import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  InternalServerExceptionSchema,
  ListPageReceiptsRequestSchema,
  ListPageReceiptsResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ReceiptSchema,
  ReceiptInfoSchema,
  ReceiptTypeSchema,
  ReceiptsListSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListpagereceiptsModel } from './model'

export const xAmzTargetSsmcontactsListpagereceipts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPageReceiptsRequest: ListPageReceiptsRequestSchema,
    ListPageReceiptsResult: ListPageReceiptsResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    Receipt: ReceiptSchema,
    ReceiptInfo: ReceiptInfoSchema,
    ReceiptType: ReceiptTypeSchema,
    ReceiptsList: ReceiptsListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListPageReceipts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListpagereceiptsModel.ListPageReceiptsQuery,
    headers: XAmzTargetSsmcontactsListpagereceiptsModel.ListPageReceiptsHeaders,
    body: 'ListPageReceiptsRequest',
    response: {
      200: 'ListPageReceiptsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all of the engagements to contact channels that have been acknowledged.',
      operationId: 'ListPageReceipts',
    },
  })
