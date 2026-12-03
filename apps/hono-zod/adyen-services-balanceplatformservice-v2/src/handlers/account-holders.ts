import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountHolderInfoSchema, AccountHolderUpdateRequestSchema } from '../components'

export const accountHoldersHandler = new Hono()
  .post('/accountHolders', sValidator('json', AccountHolderInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/accountHolders/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/accountHolders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AccountHolderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/balanceAccounts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxForms',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        formType: z.enum(['US1099k', 'US1099nec']),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        legalEntityId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/transactionRules',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxFormSummary',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ formType: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
