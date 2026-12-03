import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetVerifiedAccessEndpointPolicyResultSchema } from '../components'

export const actionGetVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'GET_GetVerifiedAccessEndpointPolicy',
      description: 'Get the Verified Access policy associated with the endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessEndpointId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetVerifiedAccessEndpointPolicy'",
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
    '/#Action=GetVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'POST_GetVerifiedAccessEndpointPolicy',
      description: 'Get the Verified Access policy associated with the endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'GetVerifiedAccessEndpointPolicy'", Version: "'2016-11-15'" }),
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
