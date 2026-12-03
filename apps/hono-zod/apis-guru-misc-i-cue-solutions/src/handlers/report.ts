import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    sValidator(
      'param',
      z.object({
        planningLevelId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/performance/:planningLevelId',
    sValidator('param', z.object({ planningLevelId: z.string() })),
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/organization',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/user',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/user',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
