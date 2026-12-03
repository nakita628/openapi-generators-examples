import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const entraDirectoriesRouter = t.router({
  getEntraDirectories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(EntraDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraDirectoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(EntraDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
