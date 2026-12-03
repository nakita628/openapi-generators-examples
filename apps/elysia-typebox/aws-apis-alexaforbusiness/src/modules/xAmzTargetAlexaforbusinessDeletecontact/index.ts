import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteContactRequestSchema,
  DeleteContactResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletecontactModel } from './model'

export const xAmzTargetAlexaforbusinessDeletecontact = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteContactRequest: DeleteContactRequestSchema,
    DeleteContactResponse: DeleteContactResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteContact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeletecontactModel.DeleteContactHeaders,
    body: 'DeleteContactRequest',
    response: {
      200: 'DeleteContactResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a contact by the contact ARN.',
      operationId: 'DeleteContact',
    },
  })
