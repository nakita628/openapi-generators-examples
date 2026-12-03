import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateManagedAccountRequestSchema } from '../components'

export const managedAccountsHandler = new Hono()
  .get(
    '/managed_accounts',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[email][contains]': z.string().default('null').exactOptional(),
        'filter[email][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'email'])
          .default('created_at')
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed_accounts', sValidator('json', CreateManagedAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/managed_accounts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed_accounts/:id/actions/disable',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed_accounts/:id/actions/enable',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
