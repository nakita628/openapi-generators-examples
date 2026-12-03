import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'IoTSecuredTunneling.OpenTunnel'",
    }),
  ),
  validator('json', OpenTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
