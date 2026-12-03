import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateRouteHandler = new Hono()
  .get(
    '/#Action=CreateRoute',
    sValidator(
      'query',
      type({
        'DestinationCidrBlock?': 'string',
        'DestinationIpv6CidrBlock?': 'string',
        'DestinationPrefixListId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'VpcEndpointId?': 'string',
        'EgressOnlyInternetGatewayId?': 'string',
        'GatewayId?': 'string',
        'InstanceId?': 'string',
        'NatGatewayId?': 'string',
        'TransitGatewayId?': 'string',
        'LocalGatewayId?': 'string',
        'CarrierGatewayId?': 'string',
        'NetworkInterfaceId?': 'string',
        RouteTableId: 'string',
        'VpcPeeringConnectionId?': 'string',
        'CoreNetworkArn?': 'string',
        Action: "'CreateRoute'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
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
    '/#Action=CreateRoute',
    sValidator('query', type({ Action: "'CreateRoute'", Version: "'2016-11-15'" })),
    sValidator(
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
