import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DBRPSchema, DBRPUpdateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    sValidator(
      'query',
      v.object({
        orgID: v.string(),
        id: v.optional(v.string()),
        bucketID: v.optional(v.string()),
        default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        db: v.optional(v.string()),
        rp: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DBRPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    sValidator('param', v.object({ dbrpID: v.string() })),
    sValidator('query', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
