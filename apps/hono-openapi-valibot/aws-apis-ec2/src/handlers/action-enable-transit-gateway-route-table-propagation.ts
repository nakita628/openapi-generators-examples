import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        TransitGatewayRouteTableAnnouncementId: v.optional(v.string()),
        Action: v.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
