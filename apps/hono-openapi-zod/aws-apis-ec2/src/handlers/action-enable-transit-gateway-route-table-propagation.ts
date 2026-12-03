import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        TransitGatewayRouteTableAnnouncementId: z.string().exactOptional(),
        Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
