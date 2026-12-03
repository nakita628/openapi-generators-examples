import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  DescribeTunnelResponseSchema,
  DescribeTunnelRequestSchema,
} from '../components'

export const xAmzTargetIoTSecuredTunnelingDescribeTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
  describeRoute({
    operationId: 'DescribeTunnel',
    description:
      '<p>Gets information about a tunnel identified by the unique tunnel id.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeTunnel</a> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTunnelResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'IoTSecuredTunneling.DescribeTunnel'",
    }),
  ),
  validator('json', DescribeTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
