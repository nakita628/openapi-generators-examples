import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociateTransitGatewayRouteTableResultSchema } from '../components'

export const actionAssociateTransitGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=AssociateTransitGatewayRouteTable',
    describeRoute({
      operationId: 'GET_AssociateTransitGatewayRouteTable',
      description:
        'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AssociateTransitGatewayRouteTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayRouteTableId: 'string',
        TransitGatewayAttachmentId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'AssociateTransitGatewayRouteTable'",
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
    '/#Action=AssociateTransitGatewayRouteTable',
    describeRoute({
      operationId: 'POST_AssociateTransitGatewayRouteTable',
      description:
        'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AssociateTransitGatewayRouteTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'AssociateTransitGatewayRouteTable'", Version: "'2016-11-15'" }),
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
