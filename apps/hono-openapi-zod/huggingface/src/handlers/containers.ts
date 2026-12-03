import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.strictObject({
                hash: z.string().meta({ description: 'The XET hash of the file' }),
                refreshUrl: z.string().meta({ description: 'The XET auth URL for the file' }),
                reconstructionUrl: z
                  .string()
                  .meta({ description: 'The XET reconstruction URL for the file' }),
                etag: z.string().meta({ description: 'The ETag of the file' }),
                size: z.number().meta({ description: 'The size of the file' }),
                contentType: z
                  .string()
                  .meta({ description: 'The content type of the file' })
                  .exactOptional(),
                uploadedAt: z
                  .string()
                  .meta({
                    description: 'ISO 8601 timestamp of when the file was added to the bucket',
                  }),
                mtime: z
                  .string()
                  .meta({
                    description:
                      'ISO 8601 original file modification time, when set by the uploader',
                  })
                  .exactOptional(),
                mtimeNanos: z
                  .number()
                  .meta({
                    description: 'Sub-millisecond remainder of mtime, in nanoseconds (0–999_999)',
                  })
                  .exactOptional(),
                mode: z
                  .number()
                  .meta({ description: 'POSIX st_mode of the file, when set by the uploader' })
                  .exactOptional(),
              }),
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
          'application/json': { schema: resolver(z.strictObject({ error: z.string() })) },
        },
        description: 'File path required',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(z.strictObject({ error: z.string() })) },
        },
        description: 'Bucket or file not found',
      },
    },
  }),
  validator(
    'param',
    z.object({
      namespace: z.string(),
      repo: z.string(),
      path: z.string().meta({ description: 'Wildcard path parameter' }),
    }),
  ),
  validator(
    'query',
    z.object({
      noContentDisposition: z.string().exactOptional(),
      download: z.string().exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      accept: z
        .literal('application/vnd.xet-fileinfo+json')
        .meta({ description: 'Returns json information about the XET file info' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
