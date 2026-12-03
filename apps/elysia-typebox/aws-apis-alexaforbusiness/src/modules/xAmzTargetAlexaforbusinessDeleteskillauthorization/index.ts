import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSkillAuthorizationRequestSchema,
  DeleteSkillAuthorizationResponseSchema,
  NotFoundExceptionSchema,
  SkillIdSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteskillauthorizationModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteskillauthorization = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteSkillAuthorizationRequest: DeleteSkillAuthorizationRequestSchema,
    DeleteSkillAuthorizationResponse: DeleteSkillAuthorizationResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    SkillId: SkillIdSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDeleteskillauthorizationModel.DeleteSkillAuthorizationHeaders,
    body: 'DeleteSkillAuthorizationRequest',
    response: {
      200: 'DeleteSkillAuthorizationResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Unlinks a third-party account from a skill.',
      operationId: 'DeleteSkillAuthorization',
    },
  })
