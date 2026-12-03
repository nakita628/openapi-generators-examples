import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteLocalGatewayRouteTableResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTable',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRouteTable',
      description: ' Deletes a local gateway route table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        LocalGatewayRouteTableId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteLocalGatewayRouteTable'",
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
    '/#Action=DeleteLocalGatewayRouteTable',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRouteTable',
      description: ' Deletes a local gateway route table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteLocalGatewayRouteTable'", Version: "'2016-11-15'" })),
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
