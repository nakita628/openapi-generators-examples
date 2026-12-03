import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchSystemTemplatesResponseSchema, SystemTemplateFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(SystemTemplateFiltersSchema).and(
          type('unknown').describe(
            'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
          ),
        ),
      }),
    )
    .output(SearchSystemTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
