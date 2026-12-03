import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CreateTransitGatewayRouteResultSchema } from '../components'

export const actionCreateTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayRoute',
    describeRoute({
      operationId: 'GET_CreateTransitGatewayRoute',
      description: 'Creates a static route for the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DestinationCidrBlock: v.string(),
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        Blackhole: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateTransitGatewayRoute'),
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
    '/#Action=CreateTransitGatewayRoute',
    describeRoute({
      operationId: 'POST_CreateTransitGatewayRoute',
      description: 'Creates a static route for the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateTransitGatewayRoute'),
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
