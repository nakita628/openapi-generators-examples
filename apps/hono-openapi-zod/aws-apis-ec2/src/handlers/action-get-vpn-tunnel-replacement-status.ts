import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        VpnConnectionId: z.string(),
        VpnTunnelOutsideIpAddress: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetVpnTunnelReplacementStatus'),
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
      z.object({
        Action: z.literal('GetVpnTunnelReplacementStatus'),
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
