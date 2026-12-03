import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
  BankAccountErrorResponse,
  PostBankAccountResponse,
  BankAccountDeletedResponse,
  AllBankAccountsResponse,
} from '../components'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    describeRoute({
      operationId: 'bank_account_verify',
      summary: 'Verify',
      description:
        "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('param', z.object({ bank_id: BankIdSchema })),
    validator('json', BankAccountVerifySchema),
    validator(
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
    describeRoute({
      operationId: 'bank_account_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
      tags: ['Bank Accounts'],
      responses: {
        '200': {
          description: 'Returns a bank account object',
          content: { $ref: '#/components/mediaTypes/bank_account' },
        },
        default: BankAccountErrorResponse,
      },
    }),
    validator('param', z.object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank_accounts/:bank_id',
    describeRoute({
      operationId: 'bank_account_delete',
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      tags: ['Bank Accounts'],
      responses: { '200': BankAccountDeletedResponse, default: BankAccountErrorResponse },
    }),
    validator('param', z.object({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    describeRoute({
      operationId: 'bank_accounts_list',
      summary: 'List',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
      tags: ['Bank Accounts'],
      responses: { '200': AllBankAccountsResponse, default: BankAccountErrorResponse },
    }),
    validator(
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
    describeRoute({
      operationId: 'bank_account_create',
      summary: 'Create',
      description:
        'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('json', BankAccountBaseSchema),
    validator('form', BankAccountBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
