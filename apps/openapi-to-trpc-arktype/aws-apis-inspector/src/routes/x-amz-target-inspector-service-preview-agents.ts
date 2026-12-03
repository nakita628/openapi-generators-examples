import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, PreviewAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServicePreviewAgentsRouter = t.router({
  postXAmzTargetInspectorServicePreviewAgents: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        previewAgentsArn: type(ArnSchema).and(
          type('unknown').describe(
            'The ARN of the assessment target whose agents you want to preview.',
          ),
        ),
      }),
    )
    .output(PreviewAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
