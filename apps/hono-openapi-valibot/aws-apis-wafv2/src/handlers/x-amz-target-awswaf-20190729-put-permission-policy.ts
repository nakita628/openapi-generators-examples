import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  PutPermissionPolicyResponseSchema,
  PutPermissionPolicyRequestSchema,
  WAFInvalidPermissionPolicyExceptionSchema,
} from '../components'

export const xAmzTargetAwswaf20190729PutPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
  describeRoute({
    operationId: 'PutPermissionPolicy',
    description:
      '<p>Attaches an IAM policy to the specified resource. Use this to share a rule group across accounts.</p> <p>You must be the owner of the rule group to perform this operation.</p> <p>This action is subject to the following restrictions:</p> <ul> <li> <p>You can attach only one policy with each <code>PutPermissionPolicy</code> request.</p> </li> <li> <p>The ARN in the request must be a valid WAF <a>RuleGroup</a> ARN and the rule group must exist in the same Region.</p> </li> <li> <p>The user making the request must be the owner of the rule group.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutPermissionPolicyResponseSchema) } },
      },
      '480': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '481': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '482': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'WAFInvalidPermissionPolicyException',
        content: {
          'application/json': { schema: resolver(WAFInvalidPermissionPolicyExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSWAF_20190729.PutPermissionPolicy'),
    }),
  ),
  validator('json', PutPermissionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
