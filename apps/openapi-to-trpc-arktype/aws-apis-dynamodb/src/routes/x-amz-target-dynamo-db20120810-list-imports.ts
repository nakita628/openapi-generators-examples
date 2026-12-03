import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListImportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListImports: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'NextToken?': 'string',
        'TableArn?': type(TableArnSchema).and(
          type('unknown').describe(
            ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
          ),
        ),
      }),
    )
    .output(ListImportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
