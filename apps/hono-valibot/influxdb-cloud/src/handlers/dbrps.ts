import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DBRPUpdateSchema, DBRPCreateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    sValidator(
      'query',
      v.partial(
        v.object({
          orgID: v.string(),
          org: v.string(),
          id: v.string(),
          bucketID: v.string(),
          default: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          db: v.string(),
          rp: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DBRPCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.partial(v.object({ orgID: v.string(), org: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.partial(v.object({ orgID: v.string(), org: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.partial(v.object({ orgID: v.string(), org: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
