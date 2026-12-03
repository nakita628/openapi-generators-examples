import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        managing_account: z.string().exactOptional(),
        billable: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        external_ref: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', AccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('json', AccountUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
