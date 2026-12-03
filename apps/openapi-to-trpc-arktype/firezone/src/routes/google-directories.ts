import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const googleDirectoriesRouter = t.router({
  getGoogleDirectories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(GoogleDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleDirectoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GoogleDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
