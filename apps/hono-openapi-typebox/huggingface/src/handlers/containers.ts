import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  describeRoute({
    description: 'Returns file metadata including size, hash, and links to XET authentication',
    summary: 'Get file metadata',
    tags: ['containers'],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    hash: Type.String({ description: 'The XET hash of the file' }),
                    refreshUrl: Type.String({ description: 'The XET auth URL for the file' }),
                    reconstructionUrl: Type.String({
                      description: 'The XET reconstruction URL for the file',
                    }),
                    etag: Type.String({ description: 'The ETag of the file' }),
                    size: Type.Number({ description: 'The size of the file' }),
                    contentType: Type.Optional(
                      Type.String({ description: 'The content type of the file' }),
                    ),
                    uploadedAt: Type.String({
                      description: 'ISO 8601 timestamp of when the file was added to the bucket',
                    }),
                    mtime: Type.Optional(
                      Type.String({
                        description:
                          'ISO 8601 original file modification time, when set by the uploader',
                      }),
                    ),
                    mtimeNanos: Type.Optional(
                      Type.Number({
                        description:
                          'Sub-millisecond remainder of mtime, in nanoseconds (0–999_999)',
                      }),
                    ),
                    mode: Type.Optional(
                      Type.Number({
                        description: 'POSIX st_mode of the file, when set by the uploader',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description:
          'XET file info returned when the Accept header is set to `application/vnd.xet-fileinfo+json`. Otherwise, a 302 redirect is returned.',
      },
      '302': {
        content: {
          'application/json': {
            schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
          },
        },
        description:
          'Redirection to file on the xet bridge (default when no specific Accept header is set)',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ error: Type.String() }, { additionalProperties: false }),
              ),
            ),
          },
        },
        description: 'File path required',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ error: Type.String() }, { additionalProperties: false }),
              ),
            ),
          },
        },
        description: 'Bucket or file not found',
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        noContentDisposition: Type.Optional(Type.String()),
        download: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(
          Type.Literal('application/vnd.xet-fileinfo+json', {
            description: 'Returns json information about the XET file info',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
