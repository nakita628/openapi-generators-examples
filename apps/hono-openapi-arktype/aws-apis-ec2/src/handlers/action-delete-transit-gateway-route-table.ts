import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTransitGatewayRouteTableResultSchema } from '../components'

export const actionDeleteTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayRouteTable',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayRouteTable',
      description:
        'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTransitGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayRouteTableId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTransitGatewayRouteTable'",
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
    '/#Action=DeleteTransitGatewayRouteTable',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayRouteTable',
      description:
        'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTransitGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteTransitGatewayRouteTable'", Version: "'2016-11-15'" }),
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
