import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EditSchema, QueuedResponseSchema, RenderResponseSchema } from '../components'

const t = initTRPC.create()

export const renderRouter = t.router({
  postRender: t.procedure
    .input(EditSchema)
    .output(QueuedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRenderId: t.procedure
    .input(
      type({
        id: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .output(RenderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
