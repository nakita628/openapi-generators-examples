import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  DisplayNameSchema,
  EnvironmentTemplateArnSchema,
  EnvironmentTemplateSummarySchema,
  EnvironmentTemplateSummaryListSchema,
  FullTemplateVersionNumberSchema,
  InternalServerExceptionSchema,
  ListEnvironmentTemplatesInputSchema,
  ListEnvironmentTemplatesOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListenvironmenttemplatesModel } from './model'

export const xAmzTargetAwsproton20200720Listenvironmenttemplates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    EnvironmentTemplateArn: EnvironmentTemplateArnSchema,
    EnvironmentTemplateSummary: EnvironmentTemplateSummarySchema,
    EnvironmentTemplateSummaryList: EnvironmentTemplateSummaryListSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEnvironmentTemplatesInput: ListEnvironmentTemplatesInputSchema,
    ListEnvironmentTemplatesOutput: ListEnvironmentTemplatesOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsproton20200720ListenvironmenttemplatesModel.ListEnvironmentTemplatesQuery,
      headers:
        XAmzTargetAwsproton20200720ListenvironmenttemplatesModel.ListEnvironmentTemplatesHeaders,
      body: 'ListEnvironmentTemplatesInput',
      response: {
        200: 'ListEnvironmentTemplatesOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List environment templates.',
        operationId: 'ListEnvironmentTemplates',
      },
    },
  )
