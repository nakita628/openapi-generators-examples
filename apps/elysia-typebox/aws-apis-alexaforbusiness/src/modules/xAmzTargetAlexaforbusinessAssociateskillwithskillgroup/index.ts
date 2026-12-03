import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssociateSkillWithSkillGroupRequestSchema,
  AssociateSkillWithSkillGroupResponseSchema,
  ConcurrentModificationExceptionSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
  SkillNotLinkedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociateskillwithskillgroupModel } from './model'

export const xAmzTargetAlexaforbusinessAssociateskillwithskillgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    AssociateSkillWithSkillGroupRequest: AssociateSkillWithSkillGroupRequestSchema,
    AssociateSkillWithSkillGroupResponse: AssociateSkillWithSkillGroupResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
    SkillNotLinkedException: SkillNotLinkedExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessAssociateskillwithskillgroupModel.AssociateSkillWithSkillGroupHeaders,
    body: 'AssociateSkillWithSkillGroupRequest',
    response: {
      200: 'AssociateSkillWithSkillGroupResponse',
      480: 'ConcurrentModificationException',
      481: 'NotFoundException',
      482: 'SkillNotLinkedException',
    },
    detail: {
      tags: [],
      description: 'Associates a skill with a skill group.',
      operationId: 'AssociateSkillWithSkillGroup',
    },
  })
