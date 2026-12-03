import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpacecraftBaseResponseSchema, SpacecraftFullResponseSchema } from '../components'

const t = initTRPC.create()

export const spacecraftRouter = t.router({
  getSpacecraft: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(SpacecraftFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacecraftSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(SpacecraftBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacecraftSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(SpacecraftBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
