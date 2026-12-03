import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionByoipCidrRouter = t.router({
  getActionProvisionByoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        'CidrAuthorizationContext?': type({
          Message: type(StringSchema).and(
            type('unknown').describe(
              'The plain-text authorization message for the prefix and account.',
            ),
          ),
          Signature: type(StringSchema).and(
            type('unknown').describe(
              'The signed authorization message for the prefix and account.',
            ),
          ),
        }).describe(
          'Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip">Configuring your BYOIP address range</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
        ),
        'PubliclyAdvertisable?': 'boolean',
        'Description?': 'string',
        'DryRun?': 'boolean',
        'PoolTagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'MultiRegion?': 'boolean',
        Action: "'ProvisionByoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionByoipCidr: t.procedure
    .input(type({ Action: "'ProvisionByoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
