import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BankAccountBaseSchema,
  BankAccountSchema,
  BankAccountVerifySchema,
  BankDeletionSchema,
  BankIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  postBankAccountsBankIdVerify: t.procedure
    .input(type({ bank_id: BankIdSchema, body: BankAccountVerifySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsBankId: t.procedure.input(type({ bank_id: BankIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBankAccountsBankId: t.procedure
    .input(type({ bank_id: BankIdSchema }))
    .output(BankDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccounts: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(BankAccountSchema).array().describe('list of bank_accounts') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure.input(BankAccountBaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
