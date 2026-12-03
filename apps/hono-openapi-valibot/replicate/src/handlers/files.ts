import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    next: v.nullable(v.pipe(v.string(), v.url())),
                    previous: v.nullable(v.pipe(v.string(), v.url())),
                    results: v.array(SchemasFileResponseSchema),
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
          content: { 'application/json': { schema: resolver(SchemasFileResponseSchema) } },
          description: 'File has been created',
        },
        '413': {
          content: {
            'application/problem+json': {
              schema: resolver(
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Files must be less than 100MB in size'] }),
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
      v.object({
        content: v.pipe(v.file(), v.description('The file content')),
        filename: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The filename')),
        ),
        metadata: v.pipe(
          v.optional(v.object({}), {}),
          v.description('User-provided metadata associated with the file'),
        ),
        type: v.pipe(
          v.optional(v.string(), 'application/octet-stream'),
          v.description('The content / MIME type for the file'),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SchemasFileResponseSchema) } },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                v.partial(
                  v.object({
                    detail: v.pipe(v.string(), v.metadata({ examples: ['File not found'] })),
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
    validator('param', v.object({ file_id: v.string() })),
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
                v.partial(
                  v.object({
                    detail: v.pipe(v.string(), v.metadata({ examples: ['File not found'] })),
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
    validator('param', v.object({ file_id: v.string() })),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Success',
        },
        '404': {
          content: {
            'application/problem+json': {
              schema: resolver(
                v.partial(
                  v.object({
                    detail: v.pipe(v.string(), v.metadata({ examples: ['File not found'] })),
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
    validator('param', v.object({ file_id: v.string() })),
    validator(
      'query',
      v.object({
        owner: v.string(),
        expiry: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
