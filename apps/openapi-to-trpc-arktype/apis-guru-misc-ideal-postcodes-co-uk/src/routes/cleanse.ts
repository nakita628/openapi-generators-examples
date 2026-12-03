import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, CleanseResponseSchema } from '../components'

const t = initTRPC.create()

export const cleanseRouter = t.router({
  postCleanseAddresses: t.procedure
    .input(
      type({
        'api_key?': ApiKeyParamSchema,
        query: type('string').describe('Freeform address input to cleanse\n'),
      }),
    )
    .output(CleanseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
