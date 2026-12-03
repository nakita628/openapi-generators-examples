import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListTagsForResourceRouter = t.router({
  postXAmzTargetAwsProton20200720ListTagsForResource: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceArn: type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the resource for the listed tags.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
