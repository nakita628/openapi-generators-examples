import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DryRun: z.stringbool().exactOptional(),
        IpamPoolId: z.string(),
        Cidr: z.string().exactOptional(),
        CidrAuthorizationContext: z
          .object({
            Message: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The plain-text authorization message for the prefix and account.',
                  }),
              )
              .exactOptional(),
            Signature: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The signed authorization message for the prefix and account.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
          })
          .exactOptional(),
        NetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ProvisionIpamPoolCidr'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({ Action: z.literal('ProvisionIpamPoolCidr'), Version: z.literal('2016-11-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
