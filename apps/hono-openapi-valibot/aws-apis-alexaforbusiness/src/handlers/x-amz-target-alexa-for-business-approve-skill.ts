import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApproveSkillResponseSchema,
  ApproveSkillRequestSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessApproveSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
  describeRoute({
    operationId: 'ApproveSkill',
    description:
      "Associates a skill with the organization under the customer's AWS account. If a skill is private, the user implicitly accepts access to this skill during enablement.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ApproveSkillResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('AlexaForBusiness.ApproveSkill'),
    }),
  ),
  validator('json', ApproveSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
