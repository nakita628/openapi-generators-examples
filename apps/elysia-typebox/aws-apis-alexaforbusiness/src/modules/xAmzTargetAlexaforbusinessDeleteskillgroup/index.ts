import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSkillGroupRequestSchema,
  DeleteSkillGroupResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteskillgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteSkillGroupRequest: DeleteSkillGroupRequestSchema,
    DeleteSkillGroupResponse: DeleteSkillGroupResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeleteskillgroupModel.DeleteSkillGroupHeaders,
    body: 'DeleteSkillGroupRequest',
    response: {
      200: 'DeleteSkillGroupResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a skill group by skill group ARN.',
      operationId: 'DeleteSkillGroup',
    },
  })
