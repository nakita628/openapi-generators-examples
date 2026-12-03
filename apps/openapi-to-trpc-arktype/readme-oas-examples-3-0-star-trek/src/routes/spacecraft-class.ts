import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpacecraftClassBaseResponseSchema, SpacecraftClassFullResponseSchema } from '../components'

const t = initTRPC.create()

export const spacecraftClassRouter = t.router({
  getSpacecraftClass: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(SpacecraftClassFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacecraftClassSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(SpacecraftClassBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacecraftClassSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(SpacecraftClassBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
