import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAttributesResponseSchema, StringSchema, TargetTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'cluster?': type(StringSchema).and(
          type('unknown').describe(
            'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
        targetType: type(TargetTypeSchema).and(
          type('unknown').describe('The type of the target to list attributes with.'),
        ),
        'attributeName?': type(StringSchema).and(
          type('unknown').describe('The name of the attribute to filter the results with. '),
        ),
        'attributeValue?': type(StringSchema).and(
          type('unknown').describe(
            'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
          ),
        ),
      }),
    )
    .output(ListAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
