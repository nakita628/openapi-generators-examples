import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteTransitGatewayConnectPeerResultSchema } from '../components'

export const actionDeleteTransitGatewayConnectPeerHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayConnectPeer',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayConnectPeer',
      description: 'Deletes the specified Connect peer.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayConnectPeerResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TransitGatewayConnectPeerId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteTransitGatewayConnectPeer'),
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
    '/#Action=DeleteTransitGatewayConnectPeer',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayConnectPeer',
      description: 'Deletes the specified Connect peer.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayConnectPeerResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteTransitGatewayConnectPeer'),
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
