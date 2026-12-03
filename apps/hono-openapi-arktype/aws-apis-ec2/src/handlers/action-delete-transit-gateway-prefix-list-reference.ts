import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTransitGatewayPrefixListReferenceResultSchema } from '../components'

export const actionDeleteTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayPrefixListReference',
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayRouteTableId: 'string',
        PrefixListId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTransitGatewayPrefixListReference'",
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
    '/#Action=DeleteTransitGatewayPrefixListReference',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayPrefixListReference',
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPrefixListReferenceResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteTransitGatewayPrefixListReference'", Version: "'2016-11-15'" }),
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
