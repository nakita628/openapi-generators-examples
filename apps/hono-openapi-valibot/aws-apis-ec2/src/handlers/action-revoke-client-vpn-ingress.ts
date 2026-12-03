import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClientVpnEndpointId: v.string(),
        TargetNetworkCidr: v.string(),
        AccessGroupId: v.optional(v.string()),
        RevokeAllGroups: v.optional(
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
        Action: v.literal('RevokeClientVpnIngress'),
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
      v.object({ Action: v.literal('RevokeClientVpnIngress'), Version: v.literal('2016-11-15') }),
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
