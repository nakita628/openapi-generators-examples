import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CustomerServiceEngagementIdSchema,
  DateTimeSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListRequestedServiceQuotaChangeHistoryRequestSchema,
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NoSuchResourceExceptionSchema,
  QuotaArnSchema,
  QuotaCodeSchema,
  QuotaNameSchema,
  QuotaUnitSchema,
  QuotaValueSchema,
  RequestIdSchema,
  RequestStatusSchema,
  RequestedServiceQuotaChangeSchema,
  RequestedServiceQuotaChangeHistoryListDefinitionSchema,
  RequesterSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  ServiceNameSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistoryModel } from './model'

export const xAmzTargetServicequotasv20190624Listrequestedservicequotachangehistory = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CustomerServiceEngagementId: CustomerServiceEngagementIdSchema,
    DateTime: DateTimeSchema,
    GlobalQuota: GlobalQuotaSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    ListRequestedServiceQuotaChangeHistoryRequest:
      ListRequestedServiceQuotaChangeHistoryRequestSchema,
    ListRequestedServiceQuotaChangeHistoryResponse:
      ListRequestedServiceQuotaChangeHistoryResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NoSuchResourceException: NoSuchResourceExceptionSchema,
    QuotaArn: QuotaArnSchema,
    QuotaCode: QuotaCodeSchema,
    QuotaName: QuotaNameSchema,
    QuotaUnit: QuotaUnitSchema,
    QuotaValue: QuotaValueSchema,
    RequestId: RequestIdSchema,
    RequestStatus: RequestStatusSchema,
    RequestedServiceQuotaChange: RequestedServiceQuotaChangeSchema,
    RequestedServiceQuotaChangeHistoryListDefinition:
      RequestedServiceQuotaChangeHistoryListDefinitionSchema,
    Requester: RequesterSchema,
    ServiceCode: ServiceCodeSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceName: ServiceNameSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistoryModel.ListRequestedServiceQuotaChangeHistoryQuery,
      headers:
        XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistoryModel.ListRequestedServiceQuotaChangeHistoryHeaders,
      body: 'ListRequestedServiceQuotaChangeHistoryRequest',
      response: {
        200: 'ListRequestedServiceQuotaChangeHistoryResponse',
        480: 'AccessDeniedException',
        481: 'NoSuchResourceException',
        482: 'IllegalArgumentException',
        483: 'InvalidPaginationTokenException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the quota increase requests for the specified service.',
        operationId: 'ListRequestedServiceQuotaChangeHistory',
      },
    },
  )
