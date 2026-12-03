import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetFlowTemplateRevisionsResponseSchema, UrnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        id: type(UrnSchema).and(
          type('unknown').describe(
            '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
          ),
        ),
      }),
    )
    .output(GetFlowTemplateRevisionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
