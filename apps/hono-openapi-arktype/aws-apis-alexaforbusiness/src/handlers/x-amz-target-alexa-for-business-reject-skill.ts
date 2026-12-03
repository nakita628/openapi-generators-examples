import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.RejectSkill'",
    }),
  ),
  validator('json', RejectSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
