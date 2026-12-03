import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesPath: t.procedure
    .input(
      type({
        path: 'string',
        'action?': 'string',
        'preview_size?': 'string',
        'with_previews?': 'boolean',
        'with_priority_color?': 'boolean',
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesPath: t.procedure
    .input(type({ path: 'string' }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesPath: t.procedure
    .input(type({ path: 'string', 'recursive?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesPath: t.procedure
    .input(type({ path: 'string' }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
