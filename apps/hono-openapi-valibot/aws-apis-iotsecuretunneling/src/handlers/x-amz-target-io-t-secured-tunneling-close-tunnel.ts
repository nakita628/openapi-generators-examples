import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CloseTunnelResponseSchema,
  CloseTunnelRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetIoTSecuredTunnelingCloseTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
  describeRoute({
    operationId: 'CloseTunnel',
    description:
      '<p>Closes a tunnel identified by the unique tunnel id. When a <code>CloseTunnel</code> request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CloseTunnel</a> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CloseTunnelResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IoTSecuredTunneling.CloseTunnel'),
    }),
  ),
  validator('json', CloseTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
