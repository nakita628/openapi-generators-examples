import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RevokeClientVpnIngressResultSchema } from '../components'

export const actionRevokeClientVpnIngressHandler = new Hono()
  .get(
    '/#Action=RevokeClientVpnIngress',
    describeRoute({
      operationId: 'GET_RevokeClientVpnIngress',
      description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RevokeClientVpnIngressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClientVpnEndpointId: z.string(),
        TargetNetworkCidr: z.string(),
        AccessGroupId: z.string().exactOptional(),
        RevokeAllGroups: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('RevokeClientVpnIngress'),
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
    '/#Action=RevokeClientVpnIngress',
    describeRoute({
      operationId: 'POST_RevokeClientVpnIngress',
      description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RevokeClientVpnIngressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RevokeClientVpnIngress'), Version: z.literal('2016-11-15') }),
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
