import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFoldersPath: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        path: 'string',
        'filter?': 'string',
        'preview_size?': 'string',
        'search?': 'string',
        'search_all?': 'boolean',
        'with_previews?': 'boolean',
        'with_priority_color?': 'boolean',
      }),
    )
    .output(type(FileEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersPath: t.procedure
    .input(type({ path: 'string' }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
