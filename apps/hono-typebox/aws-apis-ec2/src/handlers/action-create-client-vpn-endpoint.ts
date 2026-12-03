import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  SecurityGroupIdSchema,
  ClientVpnAuthenticationRequestSchema,
} from '../components'

export const actionCreateClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnEndpoint',
    tbValidator(
      'query',
      Type.Object({
        ClientCidrBlock: Type.String(),
        ServerCertificateArn: Type.String(),
        Authentication: Type.Array(ClientVpnAuthenticationRequestSchema),
        ConnectionLogOptions: Type.Object(
          {
            Enabled: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Any({ description: 'Indicates whether connection logging is enabled.' }),
              ]),
            ),
            CloudwatchLogGroup: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
                }),
              ]),
            ),
            CloudwatchLogStream: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The name of the CloudWatch Logs log stream to which the connection data is published.',
                }),
              ]),
            ),
          },
          {
            description:
              'Describes the client connection logging options for the Client VPN endpoint.',
          },
        ),
        DnsServers: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        TransportProtocol: Type.Optional(Type.Union([Type.Literal('tcp'), Type.Literal('udp')])),
        VpnPort: Type.Optional(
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
        Description: Type.Optional(Type.String()),
        SplitTunnel: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        ClientToken: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        SecurityGroupId: Type.Optional(
          Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()])),
        ),
        VpcId: Type.Optional(Type.String()),
        SelfServicePortal: Type.Optional(
          Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
        ),
        ClientConnectOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
                  }),
                ]),
              ),
              LambdaFunctionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The options for managing connection authorization for new client connections.',
            },
          ),
        ),
        SessionTimeoutHours: Type.Optional(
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
        ClientLoginBannerOptions: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
                  }),
                ]),
              ),
              BannerText: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
            },
          ),
        ),
        Action: Type.Literal('CreateClientVpnEndpoint'),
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
    '/#Action=CreateClientVpnEndpoint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateClientVpnEndpoint'),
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
