import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkflowExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowExecutionsRouter = t.router({
  postListWorkflowExecutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        imageBuildVersionArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .describe(
            'List all workflow runtime instances for the specified image build version resource ARN.',
          ),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
