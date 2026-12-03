import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetVerifiedAccessGroupPolicyResultSchema } from '../components'

export const actionGetVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'GET_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessGroupId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetVerifiedAccessGroupPolicy'",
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
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'POST_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'GetVerifiedAccessGroupPolicy'", Version: "'2016-11-15'" })),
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
