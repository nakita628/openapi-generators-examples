import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListTunnelsResponseSchema, ListTunnelsRequestSchema } from '../components'

export const xAmzTargetIoTSecuredTunnelingListTunnelsHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
  describeRoute({
    operationId: 'ListTunnels',
    description:
      '<p>List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTunnels</a> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTunnelsResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IoTSecuredTunneling.ListTunnels'),
    }),
  ),
  validator('json', ListTunnelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
