import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AcceptVpcEndpointConnectionsResultSchema, VpcEndpointIdSchema } from '../components'

export const actionAcceptVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=AcceptVpcEndpointConnections',
    describeRoute({
      operationId: 'GET_AcceptVpcEndpointConnections',
      description: 'Accepts connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AcceptVpcEndpointConnectionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ServiceId: 'string',
        VpcEndpointId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(VpcEndpointIdSchema).and('unknown')).array(),
        ),
        Action: "'AcceptVpcEndpointConnections'",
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
    '/#Action=AcceptVpcEndpointConnections',
    describeRoute({
      operationId: 'POST_AcceptVpcEndpointConnections',
      description: 'Accepts connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AcceptVpcEndpointConnectionsResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AcceptVpcEndpointConnections'", Version: "'2016-11-15'" })),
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
