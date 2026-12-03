import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  EnvironmentTemplateVersionArnSchema,
  EnvironmentTemplateVersionSummarySchema,
  EnvironmentTemplateVersionSummaryListSchema,
  InternalServerExceptionSchema,
  ListEnvironmentTemplateVersionsInputSchema,
  ListEnvironmentTemplateVersionsOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListenvironmenttemplateversionsModel } from './model'

export const xAmzTargetAwsproton20200720Listenvironmenttemplateversions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    EnvironmentTemplateVersionArn: EnvironmentTemplateVersionArnSchema,
    EnvironmentTemplateVersionSummary: EnvironmentTemplateVersionSummarySchema,
    EnvironmentTemplateVersionSummaryList: EnvironmentTemplateVersionSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEnvironmentTemplateVersionsInput: ListEnvironmentTemplateVersionsInputSchema,
    ListEnvironmentTemplateVersionsOutput: ListEnvironmentTemplateVersionsOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListenvironmenttemplateversionsModel.ListEnvironmentTemplateVersionsQuery,
      headers:
        XAmzTargetAwsproton20200720ListenvironmenttemplateversionsModel.ListEnvironmentTemplateVersionsHeaders,
      body: 'ListEnvironmentTemplateVersionsInput',
      response: {
        200: 'ListEnvironmentTemplateVersionsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List major or minor versions of an environment template with detail data.',
        operationId: 'ListEnvironmentTemplateVersions',
      },
    },
  )
