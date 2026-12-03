import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TerminateClientVpnConnectionsResultSchema } from '../components'

export const actionTerminateClientVpnConnectionsHandler = new Hono()
  .get(
    '/#Action=TerminateClientVpnConnections',
    describeRoute({
      operationId: 'GET_TerminateClientVpnConnections',
      description:
        'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TerminateClientVpnConnectionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        'ConnectionId?': 'string',
        'Username?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'TerminateClientVpnConnections'",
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
    '/#Action=TerminateClientVpnConnections',
    describeRoute({
      operationId: 'POST_TerminateClientVpnConnections',
      description:
        'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TerminateClientVpnConnectionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'TerminateClientVpnConnections'", Version: "'2016-11-15'" }),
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
