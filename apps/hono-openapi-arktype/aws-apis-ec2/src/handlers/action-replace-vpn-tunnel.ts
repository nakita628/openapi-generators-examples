import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ReplaceVpnTunnelResultSchema } from '../components'

export const actionReplaceVpnTunnelHandler = new Hono()
  .get(
    '/#Action=ReplaceVpnTunnel',
    describeRoute({
      operationId: 'GET_ReplaceVpnTunnel',
      description: 'Trigger replacement of specified VPN tunnel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceVpnTunnelResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        'ApplyPendingMaintenance?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ReplaceVpnTunnel'",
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
    '/#Action=ReplaceVpnTunnel',
    describeRoute({
      operationId: 'POST_ReplaceVpnTunnel',
      description: 'Trigger replacement of specified VPN tunnel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceVpnTunnelResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ReplaceVpnTunnel'", Version: "'2016-11-15'" })),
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
