import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        VpnConnectionId: v.string(),
        VpnTunnelOutsideIpAddress: v.string(),
        ApplyPendingMaintenance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ReplaceVpnTunnel'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator(
      'query',
      v.object({ Action: v.literal('ReplaceVpnTunnel'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
