import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SoundtrackBaseResponseSchema, SoundtrackFullResponseSchema } from '../components'

const t = initTRPC.create()

export const soundtrackRouter = t.router({
  getSoundtrack: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(SoundtrackFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSoundtrackSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(SoundtrackBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSoundtrackSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(SoundtrackBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
