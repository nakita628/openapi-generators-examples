import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetSkillGroupRequestSchema,
  GetSkillGroupResponseSchema,
  NotFoundExceptionSchema,
  SkillGroupSchema,
  SkillGroupDescriptionSchema,
  SkillGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessGetskillgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    GetSkillGroupRequest: GetSkillGroupRequestSchema,
    GetSkillGroupResponse: GetSkillGroupResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillGroup: SkillGroupSchema,
    SkillGroupDescription: SkillGroupDescriptionSchema,
    SkillGroupName: SkillGroupNameSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetSkillGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetskillgroupModel.GetSkillGroupHeaders,
    body: 'GetSkillGroupRequest',
    response: { 200: 'GetSkillGroupResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets skill group details by skill group ARN.',
      operationId: 'GetSkillGroup',
    },
  })
