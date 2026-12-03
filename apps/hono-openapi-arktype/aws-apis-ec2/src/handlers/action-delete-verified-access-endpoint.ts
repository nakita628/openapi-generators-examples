import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteVerifiedAccessEndpointResultSchema } from '../components'

export const actionDeleteVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessEndpoint',
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessEndpointId: 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteVerifiedAccessEndpoint'",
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
    '/#Action=DeleteVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessEndpoint',
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteVerifiedAccessEndpoint'", Version: "'2016-11-15'" })),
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
