import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        entityType: ScaEntityTypeSchema,
        entityId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        pageSize:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaAssociations: t.procedure.input(RemoveAssociationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchScaAssociations: t.procedure
    .input(ApproveAssociationRequestSchema)
    .output(ApproveAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
