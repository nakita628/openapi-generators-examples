import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ReplaceTransitGatewayRouteResultSchema } from '../components'

export const actionReplaceTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceTransitGatewayRoute',
    describeRoute({
      operationId: 'GET_ReplaceTransitGatewayRoute',
      description: 'Replaces the specified route in the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DestinationCidrBlock: 'string',
        TransitGatewayRouteTableId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ReplaceTransitGatewayRoute'",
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
    '/#Action=ReplaceTransitGatewayRoute',
    describeRoute({
      operationId: 'POST_ReplaceTransitGatewayRoute',
      description: 'Replaces the specified route in the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ReplaceTransitGatewayRoute'", Version: "'2016-11-15'" })),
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
