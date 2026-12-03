import { Elysia } from 'elysia'
import {
  AcceptCodeSchema,
  AcceptCodeValidationSchema,
  AcceptPageRequestSchema,
  AcceptPageResultSchema,
  AcceptTypeSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ReceiptInfoSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsAcceptpageModel } from './model'

export const xAmzTargetSsmcontactsAcceptpage = new Elysia()
  .model({
    AcceptCode: AcceptCodeSchema,
    AcceptCodeValidation: AcceptCodeValidationSchema,
    AcceptPageRequest: AcceptPageRequestSchema,
    AcceptPageResult: AcceptPageResultSchema,
    AcceptType: AcceptTypeSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ReceiptInfo: ReceiptInfoSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.AcceptPage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsAcceptpageModel.AcceptPageHeaders,
    body: 'AcceptPageRequest',
    response: {
      200: 'AcceptPageResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Used to acknowledge an engagement to a contact channel during an incident.',
      operationId: 'AcceptPage',
    },
  })
