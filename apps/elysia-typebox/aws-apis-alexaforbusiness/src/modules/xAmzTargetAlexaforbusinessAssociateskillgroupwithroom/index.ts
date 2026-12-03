import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssociateSkillGroupWithRoomRequestSchema,
  AssociateSkillGroupWithRoomResponseSchema,
  ConcurrentModificationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociateskillgroupwithroomModel } from './model'

export const xAmzTargetAlexaforbusinessAssociateskillgroupwithroom = new Elysia()
  .model({
    Arn: ArnSchema,
    AssociateSkillGroupWithRoomRequest: AssociateSkillGroupWithRoomRequestSchema,
    AssociateSkillGroupWithRoomResponse: AssociateSkillGroupWithRoomResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessAssociateskillgroupwithroomModel.AssociateSkillGroupWithRoomHeaders,
    body: 'AssociateSkillGroupWithRoomRequest',
    response: {
      200: 'AssociateSkillGroupWithRoomResponse',
      480: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Associates a skill group with a given room. This enables all skills in the associated skill group on all devices in the room.',
      operationId: 'AssociateSkillGroupWithRoom',
    },
  })
