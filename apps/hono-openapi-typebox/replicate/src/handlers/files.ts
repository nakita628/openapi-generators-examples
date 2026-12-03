import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SchemasFileResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      description:
        'Get a paginated list of all files created by the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files\n```\n\nThe response will be a paginated JSON array of file objects, sorted with the most recent file first.\n',
      operationId: 'files.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Optional(Type.Array(SchemasFileResponseSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List files',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      description:
        "Create a file by uploading its content and optional metadata.\n\nExample cURL request:\n\n```console\ncurl -X POST https://api.replicate.com/v1/files \\\n  -H \"Authorization: Token $REPLICATE_API_TOKEN\" \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'content=@/path/to/archive.zip;type=application/zip;filename=example.zip' \\\n  -F 'metadata={\"customer_reference_id\": 123};type=application/json'\n```\n\nThe request must include:\n- `content`: The file content (required)\n- `type`: The content / MIME type for the file (defaults to `application/octet-stream`)\n- `filename`: The filename (required, ≤ 255 bytes, valid UTF-8)\n- `metadata`: User-provided metadata associated with the file (defaults to `{}`, must be valid JSON)\n",
      operationId: 'files.create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchemasFileResponseSchema)) },
          },
          description: 'File has been created',
        },
        '413': {
          content: {
            'application/problem+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({ examples: ['Files must be less than 100MB in size'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Content Too Large',
        },
      },
      summary: 'Create a file',
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          content: Type.String({ description: 'The file content' }),
          filename: Type.Optional(Type.String({ maxLength: 255, description: 'The filename' })),
          metadata: Type.Optional(
            Type.Object(
              {},
              { description: 'User-provided metadata associated with the file', default: {} },
            ),
          ),
          type: Type.Optional(
            Type.String({
              description: 'The content / MIME type for the file',
              default: 'application/octet-stream',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    describeRoute({
      description:
        'Get the details of a file.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      operationId: 'files.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchemasFileResponseSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(Type.String({ examples: ['File not found'] })),
                  }),
                ),
              ),
            },
          },
          description: 'File not found',
        },
      },
      summary: 'Get a file',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    describeRoute({
      description:
        'Delete a file. Once a file has been deleted, subsequent requests to the file resource return 404 Not found.\n\nExample cURL request:\n\n```console\ncurl -X DELETE \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      operationId: 'files.delete',
      responses: {
        '204': { description: 'File has been deleted' },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(Type.String({ examples: ['File not found'] })),
                  }),
                ),
              ),
            },
          },
          description: 'File not found',
        },
      },
      summary: 'Delete a file',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/download',
    describeRoute({
      description:
        'Download a file by providing the file owner, access expiry, and a valid signature.\n\nExample cURL request:\n\n```console\ncurl -X GET "https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o/download?expiry=1708515345&owner=mattt&signature=zuoghqlrcnw8YHywkpaXQlHsVhWen%2FDZ4aal76dLiOo%3D"\n```\n',
      operationId: 'files.download',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(Type.String({ examples: ['File not found'] })),
                  }),
                ),
              ),
            },
          },
          description: 'File not found',
        },
      },
      summary: 'Download a file',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String(),
          expiry: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
