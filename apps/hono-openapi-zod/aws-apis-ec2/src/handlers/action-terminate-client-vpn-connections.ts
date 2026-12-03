import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClientVpnEndpointId: z.string(),
        ConnectionId: z.string().exactOptional(),
        Username: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('TerminateClientVpnConnections'),
        Version: z.literal('2016-11-15'),
      }),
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
      z.object({
        Action: z.literal('TerminateClientVpnConnections'),
        Version: z.literal('2016-11-15'),
      }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
