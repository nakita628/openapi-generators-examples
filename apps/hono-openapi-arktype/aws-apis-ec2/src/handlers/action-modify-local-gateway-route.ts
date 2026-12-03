import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyLocalGatewayRouteResultSchema } from '../components'

export const actionModifyLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'LocalGatewayVirtualInterfaceGroupId?': 'string',
        'NetworkInterfaceId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DestinationPrefixListId?': 'string',
        Action: "'ModifyLocalGatewayRoute'",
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
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyLocalGatewayRoute'", Version: "'2016-11-15'" })),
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
