import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const scaAssociationsRouter = t.router({
  getScaAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: ScaEntityTypeSchema,
          entityId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ),
          pageNumber: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssociationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveAssociationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScaAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(ApproveAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(ApproveAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
