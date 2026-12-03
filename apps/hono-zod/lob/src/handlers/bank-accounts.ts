import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
} from '../components'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    sValidator('param', z.object({ bank_id: BankIdSchema })),
    sValidator('json', BankAccountVerifySchema),
    sValidator(
      'form',
      z.union([
        z.strictObject({
          amounts: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(100),
                  ),
                )
                .length(2),
            )
            .meta({
              description:
                'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
            }),
        }),
        z.strictObject({
          descriptor_code: z
            .string()
            .regex(/^[Ss][Mm][A-Za-z0-9]{4}$/)
            .length(6)
            .meta({
              description:
                'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
            }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts/:bank_id',
    sValidator('param', z.object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank_accounts/:bank_id',
    sValidator('param', z.object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_accounts',
    sValidator('json', BankAccountBaseSchema),
    sValidator('form', BankAccountBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
