import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FlowTemplateFiltersSchema, SearchFlowTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(FlowTemplateFiltersSchema).and(
          type('unknown').describe(
            'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
          ),
        ),
      }),
    )
    .output(SearchFlowTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
