import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountHolderInfoSchema, AccountHolderUpdateRequestSchema } from '../components'

export const accountHoldersHandler = new Hono()
  .post('/accountHolders', sValidator('json', AccountHolderInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/accountHolders/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/accountHolders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AccountHolderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/balanceAccounts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxForms',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        formType: v.picklist(['US1099k', 'US1099nec']),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        legalEntityId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/transactionRules',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accountHolders/:id/taxFormSummary',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ formType: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
