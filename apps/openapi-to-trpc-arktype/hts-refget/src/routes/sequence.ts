import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetadataSchema, RefgetServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const sequenceRouter = t.router({
  getSequenceServiceInfo: t.procedure.output(RefgetServiceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSequenceId: t.procedure
    .input(
      type({
        id: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'end?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSequenceIdMetadata: t.procedure
    .input(type({ id: 'string' }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
