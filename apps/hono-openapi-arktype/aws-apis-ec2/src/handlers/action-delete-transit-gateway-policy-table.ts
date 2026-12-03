import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteTransitGatewayPolicyTableResultSchema } from '../components'

export const actionDeleteTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayPolicyTable',
      description: 'Deletes the specified transit gateway policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPolicyTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayPolicyTableId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTransitGatewayPolicyTable'",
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
    '/#Action=DeleteTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayPolicyTable',
      description: 'Deletes the specified transit gateway policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPolicyTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteTransitGatewayPolicyTable'", Version: "'2016-11-15'" }),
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
