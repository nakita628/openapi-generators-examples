import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClientVpnEndpointId: 'string',
        TargetNetworkCidr: 'string',
        'AccessGroupId?': 'string',
        'RevokeAllGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'RevokeClientVpnIngress'",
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
    validator('query', type({ Action: "'RevokeClientVpnIngress'", Version: "'2016-11-15'" })),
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
