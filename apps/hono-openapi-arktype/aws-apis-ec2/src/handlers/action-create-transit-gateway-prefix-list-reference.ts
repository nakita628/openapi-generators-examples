import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateTransitGatewayPrefixListReferenceResultSchema } from '../components'

export const actionCreateTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'GET_CreateTransitGatewayPrefixListReference',
      description:
        'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayRouteTableId: 'string',
        PrefixListId: 'string',
        'TransitGatewayAttachmentId?': 'string',
        'Blackhole?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateTransitGatewayPrefixListReference'",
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
    '/#Action=CreateTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'POST_CreateTransitGatewayPrefixListReference',
      description:
        'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'CreateTransitGatewayPrefixListReference'", Version: "'2016-11-15'" }),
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
