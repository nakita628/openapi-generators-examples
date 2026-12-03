import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VpcEndpointIdSchema, RejectVpcEndpointConnectionsResultSchema } from '../components'

export const actionRejectVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=RejectVpcEndpointConnections',
    describeRoute({
      operationId: 'GET_RejectVpcEndpointConnections',
      description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RejectVpcEndpointConnectionsResultSchema) } },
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
        Action: "'RejectVpcEndpointConnections'",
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
    '/#Action=RejectVpcEndpointConnections',
    describeRoute({
      operationId: 'POST_RejectVpcEndpointConnections',
      description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RejectVpcEndpointConnectionsResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RejectVpcEndpointConnections'", Version: "'2016-11-15'" })),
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
