import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DBRPSchema, DBRPUpdateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    sValidator(
      'query',
      z.object({
        orgID: z.string(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', DBRPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    sValidator('param', z.object({ dbrpID: z.string() })),
    sValidator('query', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    sValidator('param', z.object({ dbrpID: z.string() })),
    sValidator('query', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    sValidator('param', z.object({ dbrpID: z.string() })),
    sValidator('query', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
