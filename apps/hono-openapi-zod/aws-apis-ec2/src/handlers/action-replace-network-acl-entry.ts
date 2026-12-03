import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionReplaceNetworkAclEntryHandler = new Hono()
  .get(
    '/#Action=ReplaceNetworkAclEntry',
    describeRoute({
      operationId: 'GET_ReplaceNetworkAclEntry',
      description:
        'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        CidrBlock: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Egress: z.stringbool(),
        Icmp: z
          .object({
            Code: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The ICMP code. A value of -1 means all codes for the specified ICMP type.',
                  }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The ICMP type. A value of -1 means all types.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the ICMP type and code.' })
          .exactOptional(),
        Ipv6CidrBlock: z.string().exactOptional(),
        NetworkAclId: z.string(),
        PortRange: z
          .object({
            From: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The first port in the range.' }),
              )
              .exactOptional(),
            To: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.any().meta({ description: 'The last port in the range.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a range of ports.' })
          .exactOptional(),
        Protocol: z.string(),
        RuleAction: z.enum(['allow', 'deny']),
        RuleNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Action: z.literal('ReplaceNetworkAclEntry'),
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
    '/#Action=ReplaceNetworkAclEntry',
    describeRoute({
      operationId: 'POST_ReplaceNetworkAclEntry',
      description:
        'Replaces an entry (rule) in a network ACL. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ReplaceNetworkAclEntry'), Version: z.literal('2016-11-15') }),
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
