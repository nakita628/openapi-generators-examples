import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteEgressOnlyInternetGatewayResultSchema } from '../components'

export const actionDeleteEgressOnlyInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteEgressOnlyInternetGateway',
    describeRoute({
      operationId: 'GET_DeleteEgressOnlyInternetGateway',
      description: 'Deletes an egress-only internet gateway.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteEgressOnlyInternetGatewayResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        EgressOnlyInternetGatewayId: 'string',
        Action: "'DeleteEgressOnlyInternetGateway'",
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
    '/#Action=DeleteEgressOnlyInternetGateway',
    describeRoute({
      operationId: 'POST_DeleteEgressOnlyInternetGateway',
      description: 'Deletes an egress-only internet gateway.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteEgressOnlyInternetGatewayResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteEgressOnlyInternetGateway'", Version: "'2016-11-15'" }),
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
