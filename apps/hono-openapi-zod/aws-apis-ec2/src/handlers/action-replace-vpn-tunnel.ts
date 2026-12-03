import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        VpnConnectionId: z.string(),
        VpnTunnelOutsideIpAddress: z.string(),
        ApplyPendingMaintenance: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ReplaceVpnTunnel'),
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
      z.object({ Action: z.literal('ReplaceVpnTunnel'), Version: z.literal('2016-11-15') }),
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
