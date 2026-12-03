import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  PrefixListResourceIdSchema,
  ModifySecurityGroupRulesResultSchema,
  SecurityGroupRuleIdSchema,
} from '../components'

export const actionModifySecurityGroupRulesHandler = new Hono()
  .get(
    '/#Action=ModifySecurityGroupRules',
    describeRoute({
      operationId: 'GET_ModifySecurityGroupRules',
      description: 'Modifies the rules of a security group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifySecurityGroupRulesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        GroupId: z.string(),
        SecurityGroupRule: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  SecurityGroupRuleId: z.intersection(
                    SecurityGroupRuleIdSchema,
                    z.any().meta({ description: 'The ID of the security group rule.' }),
                  ),
                  SecurityGroupRule: z
                    .intersection(
                      z
                        .object({
                          IpProtocol: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>). </p> <p>Use <code>-1</code> to specify all protocols.</p>',
                                }),
                            )
                            .exactOptional(),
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
                          CidrIpv4: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length. ',
                                }),
                            )
                            .exactOptional(),
                          CidrIpv6: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length.',
                                }),
                            )
                            .exactOptional(),
                          PrefixListId: z
                            .intersection(
                              PrefixListResourceIdSchema,
                              z.any().meta({ description: 'The ID of the prefix list.' }),
                            )
                            .exactOptional(),
                          ReferencedGroupId: z
                            .intersection(
                              SecurityGroupIdSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    'The ID of the security group that is referenced in the security group rule.',
                                }),
                            )
                            .exactOptional(),
                          Description: z
                            .intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description: 'The description of the security group rule.',
                                }),
                            )
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            '<p>Describes a security group rule.</p> <p>You must specify exactly one of the following parameters, based on the rule type:</p> <ul> <li> <p>CidrIpv4</p> </li> <li> <p>CidrIpv6</p> </li> <li> <p>PrefixListId</p> </li> <li> <p>ReferencedGroupId</p> </li> </ul> <p>When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use <code>CidrIpv4</code> to specify a new IPv4 address range.</p>',
                        }),
                      z.any().meta({ description: 'Information about the security group rule.' }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Describes an update to a security group rule.' }),
              z.any(),
            ),
          ),
        ),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifySecurityGroupRules'),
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
    '/#Action=ModifySecurityGroupRules',
    describeRoute({
      operationId: 'POST_ModifySecurityGroupRules',
      description: 'Modifies the rules of a security group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifySecurityGroupRulesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifySecurityGroupRules'), Version: z.literal('2016-11-15') }),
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
