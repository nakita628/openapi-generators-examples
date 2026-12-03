import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayRouteTableId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteTransitGatewayRouteTable'),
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
      v.object({
        Action: v.literal('DeleteTransitGatewayRouteTable'),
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
