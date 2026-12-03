import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  PutSkillAuthorizationResponseSchema,
  PutSkillAuthorizationRequestSchema,
  UnauthorizedExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
  describeRoute({
    operationId: 'PutSkillAuthorization',
    description:
      "Links a user's account to a third-party skill provider. If this API operation is called by an assumed IAM role, the skill being linked must be a private skill. Also, the skill must be owned by the AWS account that assumed the IAM role.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutSkillAuthorizationResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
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
      'x-amz-target': v.literal('AlexaForBusiness.PutSkillAuthorization'),
    }),
  ),
  validator('json', PutSkillAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
