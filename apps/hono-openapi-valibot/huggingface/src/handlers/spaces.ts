import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const spacesHandler = new Hono().get(
  '/spaces/:namespace/:repo/resolve/:rev/:path',
  describeRoute({
    description: 'This endpoint requires to follow redirection',
    summary: 'Resolve a file',
    tags: ['spaces'],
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
              }),
            ),
          },
        },
        description:
          'The XET file info only available if the accept header is set to application/vnd.xet-fileinfo+json',
      },
      '302': {
        content: {
          'application/json': {
            schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
          },
        },
        description: 'Redirection to file',
      },
      '304': {
        content: {
          'application/json': {
            schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
          },
        },
        description: 'Not modified',
      },
      '307': {
        content: {
          'application/json': {
            schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
          },
        },
        description: 'Redirection to Xet endpoint',
      },
    },
  }),
  validator(
    'param',
    v.object({
      namespace: v.string(),
      repo: v.string(),
      rev: v.string(),
      path: v.pipe(v.string(), v.description('Wildcard path parameter')),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        range: v.pipe(v.string(), v.description('The range in bytes of the file to download')),
        accept: v.pipe(
          v.literal('application/vnd.xet-fileinfo+json'),
          v.description(
            'Returns json information about the XET file info - if the file is a xet file',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
