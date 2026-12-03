import { Elysia } from 'elysia'
import {
  AWSServiceAccessNotEnabledExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsRegionSchema,
  DependencyAccessDeniedExceptionSchema,
  GlobalQuotaSchema,
  IllegalArgumentExceptionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateRequestSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NoAvailableOrganizationExceptionSchema,
  QuotaCodeSchema,
  QuotaNameSchema,
  QuotaUnitSchema,
  QuotaValueSchema,
  ServiceCodeSchema,
  ServiceExceptionSchema,
  ServiceNameSchema,
  ServiceQuotaIncreaseRequestInTemplateSchema,
  ServiceQuotaIncreaseRequestInTemplateListSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel } from './model'

export const xAmzTargetServicequotasv20190624Listservicequotaincreaserequestsintemplate =
  new Elysia()
    .model({
      AWSServiceAccessNotEnabledException: AWSServiceAccessNotEnabledExceptionSchema,
      AccessDeniedException: AccessDeniedExceptionSchema,
      AwsRegion: AwsRegionSchema,
      DependencyAccessDeniedException: DependencyAccessDeniedExceptionSchema,
      GlobalQuota: GlobalQuotaSchema,
      IllegalArgumentException: IllegalArgumentExceptionSchema,
      ListServiceQuotaIncreaseRequestsInTemplateRequest:
        ListServiceQuotaIncreaseRequestsInTemplateRequestSchema,
      ListServiceQuotaIncreaseRequestsInTemplateResponse:
        ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
      NoAvailableOrganizationException: NoAvailableOrganizationExceptionSchema,
      QuotaCode: QuotaCodeSchema,
      QuotaName: QuotaNameSchema,
      QuotaUnit: QuotaUnitSchema,
      QuotaValue: QuotaValueSchema,
      ServiceCode: ServiceCodeSchema,
      ServiceException: ServiceExceptionSchema,
      ServiceName: ServiceNameSchema,
      ServiceQuotaIncreaseRequestInTemplate: ServiceQuotaIncreaseRequestInTemplateSchema,
      ServiceQuotaIncreaseRequestInTemplateList: ServiceQuotaIncreaseRequestInTemplateListSchema,
      TemplatesNotAvailableInRegionException: TemplatesNotAvailableInRegionExceptionSchema,
      TooManyRequestsException: TooManyRequestsExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel.ListServiceQuotaIncreaseRequestsInTemplateQuery,
        headers:
          XAmzTargetServicequotasv20190624ListservicequotaincreaserequestsintemplateModel.ListServiceQuotaIncreaseRequestsInTemplateHeaders,
        body: 'ListServiceQuotaIncreaseRequestsInTemplateRequest',
        response: {
          200: 'ListServiceQuotaIncreaseRequestsInTemplateResponse',
          480: 'AccessDeniedException',
          481: 'DependencyAccessDeniedException',
          482: 'ServiceException',
          483: 'TooManyRequestsException',
          484: 'IllegalArgumentException',
          485: 'AWSServiceAccessNotEnabledException',
          486: 'TemplatesNotAvailableInRegionException',
          487: 'NoAvailableOrganizationException',
        },
        detail: {
          tags: [],
          description: 'Lists the quota increase requests in the specified quota request template.',
          operationId: 'ListServiceQuotaIncreaseRequestsInTemplate',
        },
      },
    )
