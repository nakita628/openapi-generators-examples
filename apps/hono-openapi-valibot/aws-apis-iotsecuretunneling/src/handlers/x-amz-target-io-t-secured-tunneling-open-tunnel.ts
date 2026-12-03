import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OpenTunnelResponseSchema,
  OpenTunnelRequestSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetIoTSecuredTunnelingOpenTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
  describeRoute({
    operationId: 'OpenTunnel',
    description:
      '<p>Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">OpenTunnel</a> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(OpenTunnelResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('IoTSecuredTunneling.OpenTunnel'),
    }),
  ),
  validator('json', OpenTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
