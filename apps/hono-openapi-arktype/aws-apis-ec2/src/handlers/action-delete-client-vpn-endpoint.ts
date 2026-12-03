import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteClientVpnEndpointResultSchema } from '../components'

export const actionDeleteClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteClientVpnEndpoint',
    describeRoute({
      operationId: 'GET_DeleteClientVpnEndpoint',
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteClientVpnEndpoint'",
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
    '/#Action=DeleteClientVpnEndpoint',
    describeRoute({
      operationId: 'POST_DeleteClientVpnEndpoint',
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteClientVpnEndpoint'", Version: "'2016-11-15'" })),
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
