import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DisbursementRepaymentInfoUpdateSchema,
  DisbursementSchema,
  DisbursementsSchema,
  GrantInfoSchema,
  GrantSchema,
  GrantsSchema,
} from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(type({ counterpartyAccountHolderId: 'string' }))
    .output(GrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(GrantInfoSchema)
    .output(GrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantId: t.procedure
    .input(type({ grantId: 'string' }))
    .output(GrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursements: t.procedure
    .input(type({ grantId: 'string' }))
    .output(DisbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(type({ grantId: 'string', disbursementId: 'string' }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(
      type({
        grantId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        disbursementId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'repayment?': DisbursementRepaymentInfoUpdateSchema.describe(
          'Contains information about the basis points configured for repaying the disbursement.',
        ),
      }),
    )
    .output(DisbursementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
