import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, ProvisionIpamPoolCidrResultSchema } from '../components'

export const actionProvisionIpamPoolCidrHandler = new Hono()
  .get(
    '/#Action=ProvisionIpamPoolCidr',
    describeRoute({
      operationId: 'GET_ProvisionIpamPoolCidr',
      description:
        '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ProvisionIpamPoolCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        IpamPoolId: 'string',
        'Cidr?': 'string',
        'CidrAuthorizationContext?': type({
          'Message?': type(StringSchema).and(
            type('unknown').describe(
              'The plain-text authorization message for the prefix and account.',
            ),
          ),
          'Signature?': type(StringSchema).and(
            type('unknown').describe(
              'The signed authorization message for the prefix and account.',
            ),
          ),
        }).describe(
          'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
        ),
        'NetmaskLength?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ClientToken?': 'string',
        Action: "'ProvisionIpamPoolCidr'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ProvisionIpamPoolCidr',
    describeRoute({
      operationId: 'POST_ProvisionIpamPoolCidr',
      description:
        '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ProvisionIpamPoolCidrResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ProvisionIpamPoolCidr'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
