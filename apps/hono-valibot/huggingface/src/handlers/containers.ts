import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  sValidator(
    'param',
    v.object({
      namespace: v.string(),
      repo: v.string(),
      path: v.pipe(v.string(), v.description('Wildcard path parameter')),
    }),
  ),
  sValidator(
    'query',
    v.partial(v.object({ noContentDisposition: v.string(), download: v.string() })),
  ),
  sValidator(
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
