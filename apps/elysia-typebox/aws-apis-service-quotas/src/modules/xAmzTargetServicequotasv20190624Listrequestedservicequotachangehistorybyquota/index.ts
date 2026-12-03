import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CustomerServiceEngagementIdSchema,
  DateTimeSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema,
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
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
import { XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistorybyquotaModel } from './model'

export const xAmzTargetServicequotasv20190624Listrequestedservicequotachangehistorybyquota =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      CustomerServiceEngagementId: CustomerServiceEngagementIdSchema,
      DateTime: DateTimeSchema,
      GlobalQuota: GlobalQuotaSchema,
      IllegalArgumentException: IllegalArgumentExceptionSchema,
      InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
      ListRequestedServiceQuotaChangeHistoryByQuotaRequest:
        ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema,
      ListRequestedServiceQuotaChangeHistoryByQuotaResponse:
        ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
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
      '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistorybyquotaModel.ListRequestedServiceQuotaChangeHistoryByQuotaQuery,
        headers:
          XAmzTargetServicequotasv20190624ListrequestedservicequotachangehistorybyquotaModel.ListRequestedServiceQuotaChangeHistoryByQuotaHeaders,
        body: 'ListRequestedServiceQuotaChangeHistoryByQuotaRequest',
        response: {
          200: 'ListRequestedServiceQuotaChangeHistoryByQuotaResponse',
          480: 'AccessDeniedException',
          481: 'NoSuchResourceException',
          482: 'IllegalArgumentException',
          483: 'InvalidPaginationTokenException',
          484: 'ServiceException',
          485: 'TooManyRequestsException',
        },
        detail: {
          tags: [],
          description: 'Retrieves the quota increase requests for the specified quota.',
          operationId: 'ListRequestedServiceQuotaChangeHistoryByQuota',
        },
      },
    )
