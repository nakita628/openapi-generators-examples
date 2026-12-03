import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AcceptTransitGatewayPeeringAttachmentResultSchema } from '../components'

export const actionAcceptTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayPeeringAttachment',
    describeRoute({
      operationId: 'GET_AcceptTransitGatewayPeeringAttachment',
      description:
        'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AcceptTransitGatewayPeeringAttachmentResultSchema) },
          },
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
        Action: "'AcceptTransitGatewayPeeringAttachment'",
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
    '/#Action=AcceptTransitGatewayPeeringAttachment',
    describeRoute({
      operationId: 'POST_AcceptTransitGatewayPeeringAttachment',
      description:
        'Accepts a transit gateway peering attachment request. The peering attachment must be in the <code>pendingAcceptance</code> state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AcceptTransitGatewayPeeringAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'AcceptTransitGatewayPeeringAttachment'", Version: "'2016-11-15'" }),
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
