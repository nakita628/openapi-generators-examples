import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'IoTSecuredTunneling.ListTunnels'",
    }),
  ),
  validator('json', ListTunnelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
