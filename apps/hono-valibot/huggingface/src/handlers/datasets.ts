import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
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
  .post(
    '/datasets/:namespace/:repo/ask-access',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('json', v.record(v.string(), v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
