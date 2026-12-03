import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTransitGatewayConnectResultSchema } from '../components'

export const actionDeleteTransitGatewayConnectHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayConnect',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayConnect',
      description:
        'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTransitGatewayConnectResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTransitGatewayConnect'",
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
    '/#Action=DeleteTransitGatewayConnect',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayConnect',
      description:
        'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteTransitGatewayConnectResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteTransitGatewayConnect'", Version: "'2016-11-15'" })),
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
