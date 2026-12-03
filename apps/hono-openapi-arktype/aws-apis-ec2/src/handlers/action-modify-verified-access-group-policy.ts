import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModifyVerifiedAccessGroupPolicyResultSchema } from '../components'

export const actionModifyVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessGroupPolicy',
      description: 'Modifies the specified Verified Access group policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessGroupPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessGroupId: 'string',
        PolicyEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PolicyDocument?': 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyVerifiedAccessGroupPolicy'",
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
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessGroupPolicy',
      description: 'Modifies the specified Verified Access group policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessGroupPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyVerifiedAccessGroupPolicy'", Version: "'2016-11-15'" }),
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
