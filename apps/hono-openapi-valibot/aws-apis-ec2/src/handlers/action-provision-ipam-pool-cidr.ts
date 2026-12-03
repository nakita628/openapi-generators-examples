import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IpamPoolId: v.string(),
        Cidr: v.optional(v.string()),
        CidrAuthorizationContext: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Message: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The plain-text authorization message for the prefix and account.',
                    ),
                  ),
                ]),
                Signature: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The signed authorization message for the prefix and account.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
            ),
          ),
        ),
        NetmaskLength: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ProvisionIpamPoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator(
      'query',
      v.object({ Action: v.literal('ProvisionIpamPoolCidr'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
