import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

const t = initTRPC.create()

export const fileActionsRouter = t.router({
  postFileActionsBeginUploadPath: t.procedure
    .input(type({ path: 'string' }))
    .output(type(FileUploadPartEntitySchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsCopyPath: t.procedure
    .input(type({ path: 'string' }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileActionsMetadataPath: t.procedure
    .input(
      type({
        path: 'string',
        'preview_size?': 'string',
        'with_previews?': 'boolean',
        'with_priority_color?': 'boolean',
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsMovePath: t.procedure
    .input(type({ path: 'string' }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
