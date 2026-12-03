import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        GroupId: v.string(),
        SecurityGroupRule: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.object({
                  SecurityGroupRuleId: v.intersect([
                    SecurityGroupRuleIdSchema,
                    v.pipe(v.any(), v.description('The ID of the security group rule.')),
                  ]),
                  SecurityGroupRule: v.optional(
                    v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            IpProtocol: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>). </p> <p>Use <code>-1</code> to specify all protocols.</p>',
                                ),
                              ),
                            ]),
                            FromPort: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                                ),
                              ),
                            ]),
                            ToPort: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the code. A value of -1 indicates all ICMP/ICMPv6 codes. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                                ),
                              ),
                            ]),
                            CidrIpv4: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length. ',
                                ),
                              ),
                            ]),
                            CidrIpv6: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length.',
                                ),
                              ),
                            ]),
                            PrefixListId: v.intersect([
                              PrefixListResourceIdSchema,
                              v.pipe(v.any(), v.description('The ID of the prefix list.')),
                            ]),
                            ReferencedGroupId: v.intersect([
                              SecurityGroupIdSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  'The ID of the security group that is referenced in the security group rule.',
                                ),
                              ),
                            ]),
                            Description: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description('The description of the security group rule.'),
                              ),
                            ]),
                          }),
                        ),
                        v.description(
                          '<p>Describes a security group rule.</p> <p>You must specify exactly one of the following parameters, based on the rule type:</p> <ul> <li> <p>CidrIpv4</p> </li> <li> <p>CidrIpv6</p> </li> <li> <p>PrefixListId</p> </li> <li> <p>ReferencedGroupId</p> </li> </ul> <p>When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use <code>CidrIpv4</code> to specify a new IPv4 address range.</p>',
                        ),
                      ),
                      v.pipe(v.any(), v.description('Information about the security group rule.')),
                    ]),
                  ),
                }),
                v.description('Describes an update to a security group rule.'),
              ),
              v.any(),
            ]),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifySecurityGroupRules'),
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
      v.object({ Action: v.literal('ModifySecurityGroupRules'), Version: v.literal('2016-11-15') }),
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
