import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  UpdateSecurityGroupRuleDescriptionsEgressResultSchema,
  SecurityGroupRuleDescriptionSchema,
  IpRangeListSchema,
  Ipv6RangeListSchema,
  PrefixListIdListSchema,
  UserIdGroupPairListSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionUpdateSecurityGroupRuleDescriptionsEgressHandler = new Hono()
  .get(
    '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    describeRoute({
      operationId: 'GET_UpdateSecurityGroupRuleDescriptionsEgress',
      description:
        '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(UpdateSecurityGroupRuleDescriptionsEgressResultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          GroupId: Type.Optional(Type.String()),
          GroupName: Type.Optional(Type.String()),
          IpPermissions: Type.Optional(
            Type.Array(
              Type.Intersect([
                Type.Object(
                  {
                    FromPort: Type.Optional(
                      Type.Intersect([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Any({
                          description:
                            'If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the type number. A value of -1 indicates all ICMP/ICMPv6 types. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                        }),
                      ]),
                    ),
                    IpProtocol: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({
                          description:
                            '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>).</p> <p>[VPC only] Use <code>-1</code> to specify all protocols. When authorizing security group rules, specifying <code>-1</code> or a protocol number other than <code>tcp</code>, <code>udp</code>, <code>icmp</code>, or <code>icmpv6</code> allows traffic on all ports, regardless of any port range you specify. For <code>tcp</code>, <code>udp</code>, and <code>icmp</code>, you must specify a port range. For <code>icmpv6</code>, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.</p>',
                        }),
                      ]),
                    ),
                    IpRanges: Type.Optional(
                      Type.Intersect([
                        IpRangeListSchema,
                        Type.Any({ description: 'The IPv4 ranges.' }),
                      ]),
                    ),
                    Ipv6Ranges: Type.Optional(
                      Type.Intersect([
                        Ipv6RangeListSchema,
                        Type.Any({ description: '[VPC only] The IPv6 ranges.' }),
                      ]),
                    ),
                    PrefixListIds: Type.Optional(
                      Type.Intersect([
                        PrefixListIdListSchema,
                        Type.Any({ description: '[VPC only] The prefix list IDs.' }),
                      ]),
                    ),
                    ToPort: Type.Optional(
                      Type.Intersect([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Any({
                          description:
                            'If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the code. A value of -1 indicates all ICMP/ICMPv6 codes. If you specify all ICMP/ICMPv6 types, you must specify all ICMP/ICMPv6 codes.',
                        }),
                      ]),
                    ),
                    UserIdGroupPairs: Type.Optional(
                      Type.Intersect([
                        UserIdGroupPairListSchema,
                        Type.Any({
                          description:
                            'The security group and Amazon Web Services account ID pairs.',
                        }),
                      ]),
                    ),
                  },
                  { description: 'Describes a set of permissions for a security group rule.' },
                ),
                Type.Any(),
              ]),
            ),
          ),
          SecurityGroupRuleDescription: Type.Optional(
            Type.Array(Type.Intersect([SecurityGroupRuleDescriptionSchema, Type.Any()])),
          ),
          Action: Type.Literal('UpdateSecurityGroupRuleDescriptionsEgress'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    describeRoute({
      operationId: 'POST_UpdateSecurityGroupRuleDescriptionsEgress',
      description:
        '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(UpdateSecurityGroupRuleDescriptionsEgressResultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UpdateSecurityGroupRuleDescriptionsEgress'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
