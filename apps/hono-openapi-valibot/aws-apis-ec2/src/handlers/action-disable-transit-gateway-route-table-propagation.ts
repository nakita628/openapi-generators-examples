import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DisableTransitGatewayRouteTablePropagationResultSchema } from '../components'

export const actionDisableTransitGatewayRouteTablePropagationHandler = new Hono()
  .get(
    '/#Action=DisableTransitGatewayRouteTablePropagation',
    describeRoute({
      operationId: 'GET_DisableTransitGatewayRouteTablePropagation',
      description:
        'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DisableTransitGatewayRouteTablePropagationResultSchema),
            },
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
        Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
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
    '/#Action=DisableTransitGatewayRouteTablePropagation',
    describeRoute({
      operationId: 'POST_DisableTransitGatewayRouteTablePropagation',
      description:
        'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DisableTransitGatewayRouteTablePropagationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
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
