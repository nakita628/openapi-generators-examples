import { Elysia } from 'elysia'
import {
  AssociateSkillWithUsersRequestSchema,
  AssociateSkillWithUsersResponseSchema,
  ConcurrentModificationExceptionSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociateskillwithusersModel } from './model'

export const xAmzTargetAlexaforbusinessAssociateskillwithusers = new Elysia()
  .model({
    AssociateSkillWithUsersRequest: AssociateSkillWithUsersRequestSchema,
    AssociateSkillWithUsersResponse: AssociateSkillWithUsersResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessAssociateskillwithusersModel.AssociateSkillWithUsersHeaders,
    body: 'AssociateSkillWithUsersRequest',
    response: {
      200: 'AssociateSkillWithUsersResponse',
      480: 'ConcurrentModificationException',
      481: 'NotFoundException',
    },
    detail: {
      tags: [],
      description: 'Makes a private skill available for enrolled users to enable on their devices.',
      operationId: 'AssociateSkillWithUsers',
    },
  })
