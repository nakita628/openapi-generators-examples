import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetRecordIdentifierSchema, BatchGetRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const BatchGetRecordRouter = t.router({
  postBatchGetRecord: t.procedure
    .input(
      type({
        Identifiers: type(type(BatchGetRecordIdentifierSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
          ),
      }),
    )
    .output(BatchGetRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
