import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateLocalGatewayRouteResultSchema } from '../components'

export const actionCreateLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_CreateLocalGatewayRoute',
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'LocalGatewayVirtualInterfaceGroupId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NetworkInterfaceId?': 'string',
        'DestinationPrefixListId?': 'string',
        Action: "'CreateLocalGatewayRoute'",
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
    '/#Action=CreateLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_CreateLocalGatewayRoute',
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateLocalGatewayRoute'", Version: "'2016-11-15'" })),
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
