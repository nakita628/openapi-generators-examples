import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionReplaceRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceRoute',
    tbValidator(
      'query',
      Type.Object({
        DestinationCidrBlock: Type.Optional(Type.String()),
        DestinationIpv6CidrBlock: Type.Optional(Type.String()),
        DestinationPrefixListId: Type.Optional(Type.String()),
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
        VpcEndpointId: Type.Optional(Type.String()),
        EgressOnlyInternetGatewayId: Type.Optional(Type.String()),
        GatewayId: Type.Optional(Type.String()),
        InstanceId: Type.Optional(Type.String()),
        LocalTarget: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        NatGatewayId: Type.Optional(Type.String()),
        TransitGatewayId: Type.Optional(Type.String()),
        LocalGatewayId: Type.Optional(Type.String()),
        CarrierGatewayId: Type.Optional(Type.String()),
        NetworkInterfaceId: Type.Optional(Type.String()),
        RouteTableId: Type.String(),
        VpcPeeringConnectionId: Type.Optional(Type.String()),
        CoreNetworkArn: Type.Optional(Type.String()),
        Action: Type.Literal('ReplaceRoute'),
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
    '/#Action=ReplaceRoute',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ReplaceRoute'), Version: Type.Literal('2016-11-15') }),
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
