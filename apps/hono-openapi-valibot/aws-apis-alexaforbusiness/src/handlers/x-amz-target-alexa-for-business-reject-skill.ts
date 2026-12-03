import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  RejectSkillResponseSchema,
  RejectSkillRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessRejectSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
  describeRoute({
    operationId: 'RejectSkill',
    description:
      "Disassociates a skill from the organization under a user's AWS account. If the skill is a private skill, it moves to an AcceptStatus of PENDING. Any private or public skill that is rejected can be added later by calling the ApproveSkill API. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RejectSkillResponseSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.RejectSkill'),
    }),
  ),
  validator('json', RejectSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
