import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EnableTransitGatewayRouteTablePropagationResultSchema } from '../components'

export const actionEnableTransitGatewayRouteTablePropagationHandler = new Hono()
  .get(
    '/#Action=EnableTransitGatewayRouteTablePropagation',
    describeRoute({
      operationId: 'GET_EnableTransitGatewayRouteTablePropagation',
      description:
        'Enables the specified attachment to propagate routes to the specified propagation route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(EnableTransitGatewayRouteTablePropagationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'TransitGatewayRouteTableAnnouncementId?': 'string',
        Action: "'EnableTransitGatewayRouteTablePropagation'",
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
    '/#Action=EnableTransitGatewayRouteTablePropagation',
    describeRoute({
      operationId: 'POST_EnableTransitGatewayRouteTablePropagation',
      description:
        'Enables the specified attachment to propagate routes to the specified propagation route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(EnableTransitGatewayRouteTablePropagationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'EnableTransitGatewayRouteTablePropagation'", Version: "'2016-11-15'" }),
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
