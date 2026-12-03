import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetVpnTunnelReplacementStatusResultSchema } from '../components'

export const actionGetVpnTunnelReplacementStatusHandler = new Hono()
  .get(
    '/#Action=GetVpnTunnelReplacementStatus',
    describeRoute({
      operationId: 'GET_GetVpnTunnelReplacementStatus',
      description: 'Get details of available tunnel endpoint maintenance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVpnTunnelReplacementStatusResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetVpnTunnelReplacementStatus'",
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
    '/#Action=GetVpnTunnelReplacementStatus',
    describeRoute({
      operationId: 'POST_GetVpnTunnelReplacementStatus',
      description: 'Get details of available tunnel endpoint maintenance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVpnTunnelReplacementStatusResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'GetVpnTunnelReplacementStatus'", Version: "'2016-11-15'" }),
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
