import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  getFile: t.procedure
    .input(type({ 'purpose?': "'assistant' | 'composer-attachment' | 'knowledge-base-v2'" }))
    .output(type(FileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFile: t.procedure.output(FileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFileId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the name of the file. This is just for your own reference.'),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
