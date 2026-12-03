import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaDirectoriesRouter = t.router({
  getOktaDirectoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(OktaDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaDirectories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(OktaDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
