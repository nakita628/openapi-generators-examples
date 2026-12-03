import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  ErrorMessageSchema,
  InvalidInputSchema,
  ListOperationsRequestSchema,
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  OperationIdSchema,
  OperationStatusSchema,
  OperationStatusListSchema,
  OperationSummarySchema,
  OperationSummaryListSchema,
  OperationTypeSchema,
  OperationTypeListSchema,
  PageMarkerSchema,
  PageMaxItemsSchema,
  SortOrderSchema,
  StatusFlagSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ListoperationsModel } from './model'

export const xAmzTargetRoute53domainsV20140515Listoperations = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    ErrorMessage: ErrorMessageSchema,
    InvalidInput: InvalidInputSchema,
    ListOperationsRequest: ListOperationsRequestSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListOperationsSortAttributeName: ListOperationsSortAttributeNameSchema,
    OperationId: OperationIdSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusList: OperationStatusListSchema,
    OperationSummary: OperationSummarySchema,
    OperationSummaryList: OperationSummaryListSchema,
    OperationType: OperationTypeSchema,
    OperationTypeList: OperationTypeListSchema,
    PageMarker: PageMarkerSchema,
    PageMaxItems: PageMaxItemsSchema,
    SortOrder: SortOrderSchema,
    StatusFlag: StatusFlagSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRoute53domainsV20140515ListoperationsModel.ListOperationsQuery,
      headers: XAmzTargetRoute53domainsV20140515ListoperationsModel.ListOperationsHeaders,
      body: 'ListOperationsRequest',
      response: { 200: 'ListOperationsResponse', 480: 'InvalidInput' },
      detail: {
        tags: [],
        description:
          '<p>Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. </p> <p>This command runs only in the us-east-1 Region.</p>',
        operationId: 'ListOperations',
      },
    },
  )
