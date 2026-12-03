import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListComponentBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentBuildVersionsRouter = t.router({
  postListComponentBuildVersions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        componentVersionArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .describe(
            'The component version Amazon Resource Name (ARN) whose versions you want to list.',
          ),
      }),
    )
    .output(ListComponentBuildVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
