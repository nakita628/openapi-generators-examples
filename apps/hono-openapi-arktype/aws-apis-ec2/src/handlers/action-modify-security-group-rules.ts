import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        GroupId: 'string',
        SecurityGroupRule: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                SecurityGroupRuleId: type(SecurityGroupRuleIdSchema).and(
                  type('unknown').describe('The ID of the security group rule.'),
                ),
                'SecurityGroupRule?': type(
                  type({
                    'IpProtocol?': type(StringSchema).and(
                      type('unknown').describe(
                        '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>). </p> <p>Use <code>-1</code> to specify all protocols.</p>',
                      ),
                    ),
                    'FromPort?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                      ),
                    ),
                    'ToPort?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the code. A value of -1 indicates all ICMP/ICMPv6 codes. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                      ),
                    ),
                    'CidrIpv4?': type(StringSchema).and(
                      type('unknown').describe(
                        'The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length. ',
                      ),
                    ),
                    'CidrIpv6?': type(StringSchema).and(
                      type('unknown').describe(
                        'The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length.',
                      ),
                    ),
                    'PrefixListId?': type(PrefixListResourceIdSchema).and(
                      type('unknown').describe('The ID of the prefix list.'),
                    ),
                    'ReferencedGroupId?': type(SecurityGroupIdSchema).and(
                      type('unknown').describe(
                        'The ID of the security group that is referenced in the security group rule.',
                      ),
                    ),
                    'Description?': type(StringSchema).and(
                      type('unknown').describe('The description of the security group rule.'),
                    ),
                  }).describe(
                    '<p>Describes a security group rule.</p> <p>You must specify exactly one of the following parameters, based on the rule type:</p> <ul> <li> <p>CidrIpv4</p> </li> <li> <p>CidrIpv6</p> </li> <li> <p>PrefixListId</p> </li> <li> <p>ReferencedGroupId</p> </li> </ul> <p>When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use <code>CidrIpv4</code> to specify a new IPv4 address range.</p>',
                  ),
                ).and(type('unknown').describe('Information about the security group rule.')),
              }).describe('Describes an update to a security group rule.'),
            ).and('unknown'),
          ).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifySecurityGroupRules'",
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
    validator('query', type({ Action: "'ModifySecurityGroupRules'", Version: "'2016-11-15'" })),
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
