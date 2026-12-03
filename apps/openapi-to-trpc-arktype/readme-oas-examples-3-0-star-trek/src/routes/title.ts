import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TitleBaseResponseSchema, TitleFullResponseSchema } from '../components'

const t = initTRPC.create()

export const titleRouter = t.router({
  getTitle: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(TitleFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTitleSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(TitleBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTitleSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(TitleBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
