import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AuthorizeClientVpnIngressResultSchema } from '../components'

export const actionAuthorizeClientVpnIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeClientVpnIngress',
    describeRoute({
      operationId: 'GET_AuthorizeClientVpnIngress',
      description:
        'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AuthorizeClientVpnIngressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClientVpnEndpointId: v.string(),
        TargetNetworkCidr: v.string(),
        AccessGroupId: v.optional(v.string()),
        AuthorizeAllGroups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('AuthorizeClientVpnIngress'),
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
    '/#Action=AuthorizeClientVpnIngress',
    describeRoute({
      operationId: 'POST_AuthorizeClientVpnIngress',
      description:
        'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AuthorizeClientVpnIngressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('AuthorizeClientVpnIngress'),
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
