import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CustomerServiceEngagementIdSchema,
  DateTimeSchema,
  GetRequestedServiceQuotaChangeRequestSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  NoSuchResourceExceptionSchema,
  QuotaArnSchema,
  QuotaCodeSchema,
  QuotaNameSchema,
  QuotaUnitSchema,
  QuotaValueSchema,
  RequestIdSchema,
  RequestStatusSchema,
  RequestedServiceQuotaChangeSchema,
  RequesterSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  ServiceNameSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624GetrequestedservicequotachangeModel } from './model'

export const xAmzTargetServicequotasv20190624Getrequestedservicequotachange = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CustomerServiceEngagementId: CustomerServiceEngagementIdSchema,
    DateTime: DateTimeSchema,
    GetRequestedServiceQuotaChangeRequest: GetRequestedServiceQuotaChangeRequestSchema,
    GetRequestedServiceQuotaChangeResponse: GetRequestedServiceQuotaChangeResponseSchema,
    GlobalQuota: GlobalQuotaSchema,
    IllegalArgumentException: IllegalArgumentExceptionSchema,
    NoSuchResourceException: NoSuchResourceExceptionSchema,
    QuotaArn: QuotaArnSchema,
    QuotaCode: QuotaCodeSchema,
    QuotaName: QuotaNameSchema,
    QuotaUnit: QuotaUnitSchema,
    QuotaValue: QuotaValueSchema,
    RequestId: RequestIdSchema,
    RequestStatus: RequestStatusSchema,
    RequestedServiceQuotaChange: RequestedServiceQuotaChangeSchema,
    Requester: RequesterSchema,
    ServiceCode: ServiceCodeSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceName: ServiceNameSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetServicequotasv20190624GetrequestedservicequotachangeModel.GetRequestedServiceQuotaChangeHeaders,
      body: 'GetRequestedServiceQuotaChangeRequest',
      response: {
        200: 'GetRequestedServiceQuotaChangeResponse',
        480: 'AccessDeniedException',
        481: 'NoSuchResourceException',
        482: 'IllegalArgumentException',
        483: 'ServiceException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Retrieves information about the specified quota increase request.',
        operationId: 'GetRequestedServiceQuotaChange',
      },
    },
  )
