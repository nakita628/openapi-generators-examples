import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.strictObject({
                hash: v.pipe(v.string(), v.description('The XET hash of the file')),
                refreshUrl: v.pipe(v.string(), v.description('The XET auth URL for the file')),
                reconstructionUrl: v.pipe(
                  v.string(),
                  v.description('The XET reconstruction URL for the file'),
                ),
                etag: v.pipe(v.string(), v.description('The ETag of the file')),
                size: v.pipe(v.number(), v.description('The size of the file')),
                contentType: v.optional(
                  v.pipe(v.string(), v.description('The content type of the file')),
                ),
                uploadedAt: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp of when the file was added to the bucket'),
                ),
                mtime: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'ISO 8601 original file modification time, when set by the uploader',
                    ),
                  ),
                ),
                mtimeNanos: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('Sub-millisecond remainder of mtime, in nanoseconds (0–999_999)'),
                  ),
                ),
                mode: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('POSIX st_mode of the file, when set by the uploader'),
                  ),
                ),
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
          'application/json': { schema: resolver(v.strictObject({ error: v.string() })) },
        },
        description: 'File path required',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(v.strictObject({ error: v.string() })) },
        },
        description: 'Bucket or file not found',
      },
    },
  }),
  validator(
    'param',
    v.object({
      namespace: v.string(),
      repo: v.string(),
      path: v.pipe(v.string(), v.description('Wildcard path parameter')),
    }),
  ),
  validator(
    'query',
    v.partial(v.object({ noContentDisposition: v.string(), download: v.string() })),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        accept: v.pipe(
          v.literal('application/vnd.xet-fileinfo+json'),
          v.description('Returns json information about the XET file info'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
