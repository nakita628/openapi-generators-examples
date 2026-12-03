import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyVerifiedAccessEndpointPolicyResultSchema } from '../components'

export const actionModifyVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessEndpointPolicy',
      description: 'Modifies the specified Verified Access endpoint policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessEndpointId: 'string',
        PolicyEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PolicyDocument?': 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyVerifiedAccessEndpointPolicy'",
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
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessEndpointPolicy',
      description: 'Modifies the specified Verified Access endpoint policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyVerifiedAccessEndpointPolicy'", Version: "'2016-11-15'" }),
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
