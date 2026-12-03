import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('IoTSecuredTunneling.ListTunnels'),
    }),
  ),
  validator('json', ListTunnelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
