import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessorSchema,
  AccessorBillingTokenStringSchema,
  AccessorStatusSchema,
  AccessorSummarySchema,
  AccessorSummaryListSchema,
  AccessorTypeSchema,
  ArnStringSchema,
  CreateAccessorOutputSchema,
  DeleteAccessorOutputSchema,
  GetAccessorOutputSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAccessorsOutputSchema,
  OutputTagMapSchema,
  PaginationTokenSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceIdStringSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { AccessorsModel } from './model'

export const accessors = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Accessor: AccessorSchema,
    AccessorBillingTokenString: AccessorBillingTokenStringSchema,
    AccessorStatus: AccessorStatusSchema,
    AccessorSummary: AccessorSummarySchema,
    AccessorSummaryList: AccessorSummaryListSchema,
    AccessorType: AccessorTypeSchema,
    ArnString: ArnStringSchema,
    CreateAccessorOutput: CreateAccessorOutputSchema,
    DeleteAccessorOutput: DeleteAccessorOutputSchema,
    GetAccessorOutput: GetAccessorOutputSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAccessorsOutput: ListAccessorsOutputSchema,
    OutputTagMap: OutputTagMapSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceIdString: ResourceIdStringSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .get('/accessors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccessorsModel.ListAccessorsQuery,
    headers: AccessorsModel.ListAccessorsHeaders,
    response: {
      200: 'ListAccessorsOutput',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of the accessors and their properties. Accessor objects are containers that have the information required for token based access to your Ethereum nodes.',
      operationId: 'ListAccessors',
    },
  })
  .post('/accessors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccessorsModel.CreateAccessorHeaders,
    body: AccessorsModel.CreateAccessorBody,
    response: {
      200: 'CreateAccessorOutput',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceAlreadyExistsException',
      483: 'ThrottlingException',
      484: 'ResourceLimitExceededException',
      485: 'InternalServiceErrorException',
      486: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new accessor for use with Managed Blockchain Ethereum nodes. An accessor contains information required for token based access to your Ethereum nodes.',
      operationId: 'CreateAccessor',
    },
  })
  .get('/accessors/:AccessorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccessorsModel.GetAccessorParams,
    headers: AccessorsModel.GetAccessorHeaders,
    response: {
      200: 'GetAccessorOutput',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns detailed information about an accessor. An accessor object is a container that has the information required for token based access to your Ethereum nodes.',
      operationId: 'GetAccessor',
    },
  })
  .delete('/accessors/:AccessorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccessorsModel.DeleteAccessorParams,
    headers: AccessorsModel.DeleteAccessorHeaders,
    response: {
      200: 'DeleteAccessorOutput',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an accessor that your Amazon Web Services account owns. An accessor object is a container that has the information required for token based access to your Ethereum nodes including, the <code>BILLING_TOKEN</code>. After an accessor is deleted, the status of the accessor changes from <code>AVAILABLE</code> to <code>PENDING_DELETION</code>. An accessor in the <code>PENDING_DELETION</code> state can’t be used for new WebSocket requests or HTTP requests. However, WebSocket connections that were initiated while the accessor was in the <code>AVAILABLE</code> state remain open until they expire (up to 2 hours).',
      operationId: 'DeleteAccessor',
    },
  })
