import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListExportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListExports: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TableArn?': type(TableArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) associated with the exported table.',
          ),
        ),
      }),
    )
    .output(ListExportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
