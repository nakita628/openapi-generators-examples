import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                hash: type('string').describe('The XET hash of the file'),
                refreshUrl: type('string').describe('The XET auth URL for the file'),
                reconstructionUrl: type('string').describe(
                  'The XET reconstruction URL for the file',
                ),
                etag: type('string').describe('The ETag of the file'),
                size: type('number').describe('The size of the file'),
                'contentType?': type('string').describe('The content type of the file'),
                uploadedAt: type('string').describe(
                  'ISO 8601 timestamp of when the file was added to the bucket',
                ),
                'mtime?': type('string').describe(
                  'ISO 8601 original file modification time, when set by the uploader',
                ),
                'mtimeNanos?': type('number').describe(
                  'Sub-millisecond remainder of mtime, in nanoseconds (0–999_999)',
                ),
                'mode?': type('number').describe(
                  'POSIX st_mode of the file, when set by the uploader',
                ),
                '+': 'reject',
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
          'application/json': { schema: resolver(type({ error: 'string', '+': 'reject' })) },
        },
        description: 'File path required',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(type({ error: 'string', '+': 'reject' })) },
        },
        description: 'Bucket or file not found',
      },
    },
  }),
  validator(
    'param',
    type({
      namespace: 'string',
      repo: 'string',
      path: type('string').describe('Wildcard path parameter'),
    }),
  ),
  validator('query', type({ 'noContentDisposition?': 'string', 'download?': 'string' })),
  validator(
    'header',
    type({
      'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
        'Returns json information about the XET file info',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
