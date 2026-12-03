import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteVpnConnectionRouteHandler = new Hono()
  .get(
    '/#Action=DeleteVpnConnectionRoute',
    describeRoute({
      operationId: 'GET_DeleteVpnConnectionRoute',
      description:
        'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        DestinationCidrBlock: 'string',
        VpnConnectionId: 'string',
        Action: "'DeleteVpnConnectionRoute'",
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
    '/#Action=DeleteVpnConnectionRoute',
    describeRoute({
      operationId: 'POST_DeleteVpnConnectionRoute',
      description:
        'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteVpnConnectionRoute'", Version: "'2016-11-15'" })),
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
