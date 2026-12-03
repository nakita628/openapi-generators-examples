import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSchemasResponseSchema, RegistryIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSchemasRouter = t.router({
  postXAmzTargetAWSGlueListSchemas: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'RegistryId?': type(RegistryIdSchema).and(
          type('unknown').describe(
            'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
          ),
        ),
      }),
    )
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
