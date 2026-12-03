import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVpnConnectionOptionsResultSchema } from '../components'

export const actionModifyVpnConnectionOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpnConnectionOptions',
    describeRoute({
      operationId: 'GET_ModifyVpnConnectionOptions',
      description:
        '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpnConnectionOptionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VpnConnectionId: z.string(),
        LocalIpv4NetworkCidr: z.string().exactOptional(),
        RemoteIpv4NetworkCidr: z.string().exactOptional(),
        LocalIpv6NetworkCidr: z.string().exactOptional(),
        RemoteIpv6NetworkCidr: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVpnConnectionOptions'),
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
    '/#Action=ModifyVpnConnectionOptions',
    describeRoute({
      operationId: 'POST_ModifyVpnConnectionOptions',
      description:
        '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpnConnectionOptionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVpnConnectionOptions'),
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
