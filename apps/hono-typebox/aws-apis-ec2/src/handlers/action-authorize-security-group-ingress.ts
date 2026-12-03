import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  IpRangeListSchema,
  Ipv6RangeListSchema,
  PrefixListIdListSchema,
  UserIdGroupPairListSchema,
} from '../components'

export const actionAuthorizeSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        CidrIp: Type.Optional(Type.String()),
        FromPort: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                        description: 'The security group and Amazon Web Services account ID pairs.',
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
        IpProtocol: Type.Optional(Type.String()),
        SourceSecurityGroupName: Type.Optional(Type.String()),
        SourceSecurityGroupOwnerId: Type.Optional(Type.String()),
        ToPort: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('AuthorizeSecurityGroupIngress'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AuthorizeSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AuthorizeSecurityGroupIngress'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
