import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSystemTemplateRevisionsResponseSchema, UrnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        id: type(UrnSchema).and(
          type('unknown').describe(
            '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
          ),
        ),
      }),
    )
    .output(GetSystemTemplateRevisionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
