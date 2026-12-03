import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupRuleDescriptionSchema,
  UpdateSecurityGroupRuleDescriptionsIngressResultSchema,
  IpRangeSchema,
  Ipv6RangeSchema,
  PrefixListIdSchema,
  UserIdGroupPairSchema,
} from '../components'

export const actionUpdateSecurityGroupRuleDescriptionsIngressHandler = new Hono()
  .get(
    '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    describeRoute({
      operationId: 'GET_UpdateSecurityGroupRuleDescriptionsIngress',
      description:
        'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(UpdateSecurityGroupRuleDescriptionsIngressResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        GroupId: z.string().exactOptional(),
        GroupName: z.string().exactOptional(),
        IpPermissions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    FromPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                          }),
                      )
                      .exactOptional(),
                    IpProtocol: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>).</p> <p>[VPC only] Use <code>-1</code> to specify all protocols. When authorizing security group rules, specifying <code>-1</code> or a protocol number other than <code>tcp</code>, <code>udp</code>, <code>icmp</code>, or <code>icmpv6</code> allows traffic on all ports, regardless of any port range you specify. For <code>tcp</code>, <code>udp</code>, and <code>icmp</code>, you must specify a port range. For <code>icmpv6</code>, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.</p>',
                          }),
                      )
                      .exactOptional(),
                    IpRanges: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(IpRangeSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The IPv4 ranges.' }),
                      )
                      .exactOptional(),
                    Ipv6Ranges: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(Ipv6RangeSchema, z.any())),
                        ),
                        z.any().meta({ description: '[VPC only] The IPv6 ranges.' }),
                      )
                      .exactOptional(),
                    PrefixListIds: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(PrefixListIdSchema, z.any())),
                        ),
                        z.any().meta({ description: '[VPC only] The prefix list IDs.' }),
                      )
                      .exactOptional(),
                    ToPort: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the code. A value of -1 indicates all ICMP/ICMPv6 codes. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                          }),
                      )
                      .exactOptional(),
                    UserIdGroupPairs: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(UserIdGroupPairSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'The security group and Amazon Web Services account ID pairs.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Describes a set of permissions for a security group rule.',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        SecurityGroupRuleDescription: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupRuleDescriptionSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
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
    '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    describeRoute({
      operationId: 'POST_UpdateSecurityGroupRuleDescriptionsIngress',
      description:
        'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(UpdateSecurityGroupRuleDescriptionsIngressResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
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
