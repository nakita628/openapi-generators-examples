import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  NameInUseExceptionSchema,
  NotFoundExceptionSchema,
  SkillGroupDescriptionSchema,
  SkillGroupNameSchema,
  UpdateSkillGroupRequestSchema,
  UpdateSkillGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdateskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessUpdateskillgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    NameInUseException: NameInUseExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillGroupDescription: SkillGroupDescriptionSchema,
    SkillGroupName: SkillGroupNameSchema,
    UpdateSkillGroupRequest: UpdateSkillGroupRequestSchema,
    UpdateSkillGroupResponse: UpdateSkillGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdateskillgroupModel.UpdateSkillGroupHeaders,
    body: 'UpdateSkillGroupRequest',
    response: {
      200: 'UpdateSkillGroupResponse',
      480: 'NotFoundException',
      481: 'NameInUseException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates skill group details by skill group ARN.',
      operationId: 'UpdateSkillGroup',
    },
  })
