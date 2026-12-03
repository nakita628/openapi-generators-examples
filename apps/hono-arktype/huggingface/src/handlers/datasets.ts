import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'header',
      type({
        'range?': type('string').describe('The range in bytes of the file to download'),
        'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
          'Returns json information about the XET file info - if the file is a xet file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:namespace/:repo/ask-access',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('json', type({ '[string]': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
