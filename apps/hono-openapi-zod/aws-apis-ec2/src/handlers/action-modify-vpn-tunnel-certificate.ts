import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVpnTunnelCertificateResultSchema } from '../components'

export const actionModifyVpnTunnelCertificateHandler = new Hono()
  .get(
    '/#Action=ModifyVpnTunnelCertificate',
    describeRoute({
      operationId: 'GET_ModifyVpnTunnelCertificate',
      description: 'Modifies the VPN tunnel endpoint certificate.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpnTunnelCertificateResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VpnConnectionId: z.string(),
        VpnTunnelOutsideIpAddress: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVpnTunnelCertificate'),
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
    '/#Action=ModifyVpnTunnelCertificate',
    describeRoute({
      operationId: 'POST_ModifyVpnTunnelCertificate',
      description: 'Modifies the VPN tunnel endpoint certificate.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpnTunnelCertificateResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVpnTunnelCertificate'),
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
