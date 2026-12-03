import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AWSAccountIdSchema, ListS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceListS3Resources: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'memberAccountId?': type(AWSAccountIdSchema).and(
          type('unknown').describe(
            '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
          ),
        ),
      }),
    )
    .output(ListS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
