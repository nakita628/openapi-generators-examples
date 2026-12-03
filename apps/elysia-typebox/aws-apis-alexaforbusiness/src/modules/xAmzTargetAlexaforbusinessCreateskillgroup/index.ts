import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  ConcurrentModificationExceptionSchema,
  CreateSkillGroupRequestSchema,
  CreateSkillGroupResponseSchema,
  LimitExceededExceptionSchema,
  SkillGroupDescriptionSchema,
  SkillGroupNameSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreateskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessCreateskillgroup = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateSkillGroupRequest: CreateSkillGroupRequestSchema,
    CreateSkillGroupResponse: CreateSkillGroupResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    SkillGroupDescription: SkillGroupDescriptionSchema,
    SkillGroupName: SkillGroupNameSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreateskillgroupModel.CreateSkillGroupHeaders,
    body: 'CreateSkillGroupRequest',
    response: {
      200: 'CreateSkillGroupResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Creates a skill group with a specified name and description.',
      operationId: 'CreateSkillGroup',
    },
  })
