import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetResourcePoliciesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourcepoliciesRouter = t.router({
  postGetresourcepolicies: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceArns: type(StringSchema)
          .array()
          .describe(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
          ),
        'principal?': type('string').describe('Specifies the principal.'),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
