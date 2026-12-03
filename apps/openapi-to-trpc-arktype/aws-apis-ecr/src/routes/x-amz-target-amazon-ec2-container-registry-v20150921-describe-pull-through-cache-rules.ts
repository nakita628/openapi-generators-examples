import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribePullThroughCacheRulesResponseSchema,
  PullThroughCacheRuleRepositoryPrefixListSchema,
  RegistryIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'registryId?': type(RegistryIdSchema).and(
            type('unknown').describe(
              'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
            ),
          ),
          'ecrRepositoryPrefixes?': type(PullThroughCacheRuleRepositoryPrefixListSchema).and(
            type('unknown').describe(
              'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
            ),
          ),
        }),
      )
      .output(DescribePullThroughCacheRulesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
