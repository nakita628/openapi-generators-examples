import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StyleEntitySchema } from '../components'

const t = initTRPC.create()

export const stylesRouter = t.router({
  getStylesPath: t.procedure
    .input(type({ path: 'string' }))
    .output(StyleEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStylesPath: t.procedure.input(type({ path: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStylesPath: t.procedure
    .input(type({ path: 'string' }))
    .output(StyleEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
