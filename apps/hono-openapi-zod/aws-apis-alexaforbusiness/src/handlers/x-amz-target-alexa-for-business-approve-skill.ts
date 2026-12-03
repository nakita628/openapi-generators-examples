import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.ApproveSkill'),
    }),
  ),
  validator('json', ApproveSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
