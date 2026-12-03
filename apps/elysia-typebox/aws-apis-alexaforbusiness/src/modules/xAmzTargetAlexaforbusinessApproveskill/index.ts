import { Elysia } from 'elysia'
import {
  ApproveSkillRequestSchema,
  ApproveSkillResponseSchema,
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessApproveskillModel } from './model'

export const xAmzTargetAlexaforbusinessApproveskill = new Elysia()
  .model({
    ApproveSkillRequest: ApproveSkillRequestSchema,
    ApproveSkillResponse: ApproveSkillResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ApproveSkill', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessApproveskillModel.ApproveSkillHeaders,
    body: 'ApproveSkillRequest',
    response: {
      200: 'ApproveSkillResponse',
      480: 'LimitExceededException',
      481: 'NotFoundException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        "Associates a skill with the organization under the customer's AWS account. If a skill is private, the user implicitly accepts access to this skill during enablement.",
      operationId: 'ApproveSkill',
    },
  })
