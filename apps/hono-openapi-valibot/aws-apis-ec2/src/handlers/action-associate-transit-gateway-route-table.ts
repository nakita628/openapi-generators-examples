import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('AssociateTransitGatewayRouteTable'),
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
      v.object({
        Action: v.literal('AssociateTransitGatewayRouteTable'),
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
