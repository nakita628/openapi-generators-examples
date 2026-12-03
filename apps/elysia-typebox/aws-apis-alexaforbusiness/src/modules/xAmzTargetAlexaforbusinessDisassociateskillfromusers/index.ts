import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DisassociateSkillFromUsersRequestSchema,
  DisassociateSkillFromUsersResponseSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDisassociateskillfromusersModel } from './model'

export const xAmzTargetAlexaforbusinessDisassociateskillfromusers = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DisassociateSkillFromUsersRequest: DisassociateSkillFromUsersRequestSchema,
    DisassociateSkillFromUsersResponse: DisassociateSkillFromUsersResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDisassociateskillfromusersModel.DisassociateSkillFromUsersHeaders,
    body: 'DisassociateSkillFromUsersRequest',
    response: {
      200: 'DisassociateSkillFromUsersResponse',
      480: 'ConcurrentModificationException',
      481: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Makes a private skill unavailable for enrolled users and prevents them from enabling it on their devices.',
      operationId: 'DisassociateSkillFromUsers',
    },
  })
