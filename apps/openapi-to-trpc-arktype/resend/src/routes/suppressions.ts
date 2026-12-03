import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const suppressionsRouter = t.router({
  getSuppressions: t.procedure
    .input(
      type({
        'origin?': "'bounce' | 'complaint' | 'manual'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListSuppressionsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressions: t.procedure
    .input(CreateSuppressionOptionsSchema)
    .output(CreateSuppressionResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchAdd: t.procedure
    .input(BatchAddSuppressionsOptionsSchema)
    .output(BatchAddSuppressionsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuppressionsBatchRemove: t.procedure
    .input(BatchRemoveSuppressionsOptionsSchema)
    .output(BatchRemoveSuppressionsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionsSuppression: t.procedure
    .input(type({ suppression: 'string' }))
    .output(GetSuppressionResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionsSuppression: t.procedure
    .input(type({ suppression: 'string' }))
    .output(RemoveSuppressionResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
