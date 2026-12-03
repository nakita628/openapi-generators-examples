import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  NotFoundExceptionSchema,
  RejectSkillRequestSchema,
  RejectSkillResponseSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessRejectskillModel } from './model'

export const xAmzTargetAlexaforbusinessRejectskill = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    RejectSkillRequest: RejectSkillRequestSchema,
    RejectSkillResponse: RejectSkillResponseSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.RejectSkill', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessRejectskillModel.RejectSkillHeaders,
    body: 'RejectSkillRequest',
    response: {
      200: 'RejectSkillResponse',
      480: 'ConcurrentModificationException',
      481: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Disassociates a skill from the organization under a user's AWS account. If the skill is a private skill, it moves to an AcceptStatus of PENDING. Any private or public skill that is rejected can be added later by calling the ApproveSkill API. ",
      operationId: 'RejectSkill',
    },
  })
