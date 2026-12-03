import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchListSchema,
  BatchSchema,
  CreateBatchRequestSchema,
  DeletedBatchSchema,
} from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('number.integer >= 1').describe(
          'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
        ),
        'status?': type("'completed'").describe(
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
        ),
      }),
    )
    .output(BatchListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatches: t.procedure
    .input(CreateBatchRequestSchema)
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesId: t.procedure
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
    .output(DeletedBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchesIdCancel: t.procedure
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
