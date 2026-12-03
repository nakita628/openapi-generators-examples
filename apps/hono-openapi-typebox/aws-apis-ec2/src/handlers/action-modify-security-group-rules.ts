import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  SecurityGroupIdSchema,
  PrefixListResourceIdSchema,
  ModifySecurityGroupRulesResultSchema,
  SecurityGroupRuleIdSchema,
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

export const actionModifySecurityGroupRulesHandler = new Hono()
  .get(
    '/#Action=ModifySecurityGroupRules',
    describeRoute({
      operationId: 'GET_ModifySecurityGroupRules',
      description: 'Modifies the rules of a security group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifySecurityGroupRulesResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          GroupId: Type.String(),
          SecurityGroupRule: Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  SecurityGroupRuleId: Type.Intersect([
                    SecurityGroupRuleIdSchema,
                    Type.Any({ description: 'The ID of the security group rule.' }),
                  ]),
                  SecurityGroupRule: Type.Optional(
                    Type.Intersect([
                      Type.Object(
                        {
                          IpProtocol: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href="http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>). </p> <p>Use <code>-1</code> to specify all protocols.</p>',
                              }),
                            ]),
                          ),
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
                          CidrIpv4: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  'The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length. ',
                              }),
                            ]),
                          ),
                          CidrIpv6: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  'The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length.',
                              }),
                            ]),
                          ),
                          PrefixListId: Type.Optional(
                            Type.Intersect([
                              PrefixListResourceIdSchema,
                              Type.Any({ description: 'The ID of the prefix list.' }),
                            ]),
                          ),
                          ReferencedGroupId: Type.Optional(
                            Type.Intersect([
                              SecurityGroupIdSchema,
                              Type.Any({
                                description:
                                  'The ID of the security group that is referenced in the security group rule.',
                              }),
                            ]),
                          ),
                          Description: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description: 'The description of the security group rule.',
                              }),
                            ]),
                          ),
                        },
                        {
                          description:
                            '<p>Describes a security group rule.</p> <p>You must specify exactly one of the following parameters, based on the rule type:</p> <ul> <li> <p>CidrIpv4</p> </li> <li> <p>CidrIpv6</p> </li> <li> <p>PrefixListId</p> </li> <li> <p>ReferencedGroupId</p> </li> </ul> <p>When you modify a rule, you cannot change the rule type. For example, if the rule uses an IPv4 address range, you must use <code>CidrIpv4</code> to specify a new IPv4 address range.</p>',
                        },
                      ),
                      Type.Any({ description: 'Information about the security group rule.' }),
                    ]),
                  ),
                },
                { description: 'Describes an update to a security group rule.' },
              ),
              Type.Any(),
            ]),
          ),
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
          Action: Type.Literal('ModifySecurityGroupRules'),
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
    '/#Action=ModifySecurityGroupRules',
    describeRoute({
      operationId: 'POST_ModifySecurityGroupRules',
      description: 'Modifies the rules of a security group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifySecurityGroupRulesResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifySecurityGroupRules'),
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
