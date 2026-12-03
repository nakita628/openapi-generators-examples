import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  InternalServerExceptionSchema,
  ListServiceTemplateVersionsInputSchema,
  ListServiceTemplateVersionsOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceTemplateVersionArnSchema,
  ServiceTemplateVersionSummarySchema,
  ServiceTemplateVersionSummaryListSchema,
  StatusMessageSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListservicetemplateversionsModel } from './model'

export const xAmzTargetAwsproton20200720Listservicetemplateversions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServiceTemplateVersionsInput: ListServiceTemplateVersionsInputSchema,
    ListServiceTemplateVersionsOutput: ListServiceTemplateVersionsOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceTemplateVersionArn: ServiceTemplateVersionArnSchema,
    ServiceTemplateVersionSummary: ServiceTemplateVersionSummarySchema,
    ServiceTemplateVersionSummaryList: ServiceTemplateVersionSummaryListSchema,
    StatusMessage: StatusMessageSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListservicetemplateversionsModel.ListServiceTemplateVersionsQuery,
      headers:
        XAmzTargetAwsproton20200720ListservicetemplateversionsModel.ListServiceTemplateVersionsHeaders,
      body: 'ListServiceTemplateVersionsInput',
      response: {
        200: 'ListServiceTemplateVersionsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List major or minor versions of a service template with detail data.',
        operationId: 'ListServiceTemplateVersions',
      },
    },
  )
