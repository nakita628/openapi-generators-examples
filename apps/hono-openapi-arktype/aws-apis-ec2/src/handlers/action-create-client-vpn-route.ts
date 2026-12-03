import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateClientVpnRouteResultSchema } from '../components'

export const actionCreateClientVpnRouteHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnRoute',
    describeRoute({
      operationId: 'GET_CreateClientVpnRoute',
      description:
        'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        DestinationCidrBlock: 'string',
        TargetVpcSubnetId: 'string',
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateClientVpnRoute'",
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
    '/#Action=CreateClientVpnRoute',
    describeRoute({
      operationId: 'POST_CreateClientVpnRoute',
      description:
        'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnRouteResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateClientVpnRoute'", Version: "'2016-11-15'" })),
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
