import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const containersHandler = new Hono().get(
  '/containers/:namespace/:repo/resolve/:path',
  sValidator(
    'param',
    type({
      namespace: 'string',
      repo: 'string',
      path: type('string').describe('Wildcard path parameter'),
    }),
  ),
  sValidator('query', type({ 'noContentDisposition?': 'string', 'download?': 'string' })),
  sValidator(
    'header',
    type({
      'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
        'Returns json information about the XET file info',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
