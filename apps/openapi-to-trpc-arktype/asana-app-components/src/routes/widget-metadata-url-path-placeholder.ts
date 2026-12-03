import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WidgetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const widgetMetadataUrlPathPlaceholderRouter = t.router({
  getWidgetMetadataUrlPathPlaceholder: t.procedure
    .input(
      type({
        resource_url: 'string',
        workspace: 'string',
        task: 'string',
        user: 'string',
        attachment: 'string',
        expires_at: 'string',
      }),
    )
    .output(WidgetMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
