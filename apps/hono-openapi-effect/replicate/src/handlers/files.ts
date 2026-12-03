import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { SchemasFileResponseSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    previous: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    results: Schema.optionalKey(Schema.Array(SchemasFileResponseSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasFileResponseSchema)),
            },
          },
          description: 'File has been created',
        },
        '413': {
          content: {
            'application/problem+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Files must be less than 100MB in size'],
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.instanceOf(File).annotate({ description: 'The file content' }),
          filename: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The filename' }),
          ),
          metadata: Schema.Struct({})
            .pipe(Schema.withDecodingDefaultType(Effect.succeed({})))
            .annotate({ description: 'User-provided metadata associated with the file' }),
          type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ).annotate({ description: 'The content / MIME type for the file' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasFileResponseSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['File not found'] }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['File not found'] }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['File not found'] }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          expiry: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
