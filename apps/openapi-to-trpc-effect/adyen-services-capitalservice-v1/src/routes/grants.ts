import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ counterpartyAccountHolderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrantsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(Schema.toStandardSchemaV1(GrantInfoSchema))
    .output(Schema.toStandardSchemaV1(GrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisbursementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ grantId: Schema.String, disbursementId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisbursementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGrantsGrantIdDisbursementsDisbursementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          disbursementId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          repayment: Schema.optionalKey(
            DisbursementRepaymentInfoUpdateSchema.annotate({
              description:
                'Contains information about the basis points configured for repaying the disbursement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisbursementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
