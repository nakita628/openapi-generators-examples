import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  InternalServerExceptionSchema,
  ListServicesInputSchema,
  ListServicesOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ResourceNameSchema,
  ServiceArnSchema,
  ServiceStatusSchema,
  ServiceSummarySchema,
  ServiceSummaryListSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListservicesModel } from './model'

export const xAmzTargetAwsproton20200720Listservices = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServicesInput: ListServicesInputSchema,
    ListServicesOutput: ListServicesOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    ServiceArn: ServiceArnSchema,
    ServiceStatus: ServiceStatusSchema,
    ServiceSummary: ServiceSummarySchema,
    ServiceSummaryList: ServiceSummaryListSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.ListServices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsproton20200720ListservicesModel.ListServicesQuery,
    headers: XAmzTargetAwsproton20200720ListservicesModel.ListServicesHeaders,
    body: 'ListServicesInput',
    response: {
      200: 'ListServicesOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'List services with summaries of detail data.',
      operationId: 'ListServices',
    },
  })
