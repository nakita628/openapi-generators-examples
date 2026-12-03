import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  DisplayNameSchema,
  FullTemplateVersionNumberSchema,
  InternalServerExceptionSchema,
  ListServiceTemplatesInputSchema,
  ListServiceTemplatesOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ServiceTemplateArnSchema,
  ServiceTemplateSummarySchema,
  ServiceTemplateSummaryListSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListservicetemplatesModel } from './model'

export const xAmzTargetAwsproton20200720Listservicetemplates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServiceTemplatesInput: ListServiceTemplatesInputSchema,
    ListServiceTemplatesOutput: ListServiceTemplatesOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ServiceTemplateArn: ServiceTemplateArnSchema,
    ServiceTemplateSummary: ServiceTemplateSummarySchema,
    ServiceTemplateSummaryList: ServiceTemplateSummaryListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.ListServiceTemplates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsproton20200720ListservicetemplatesModel.ListServiceTemplatesQuery,
    headers: XAmzTargetAwsproton20200720ListservicetemplatesModel.ListServiceTemplatesHeaders,
    body: 'ListServiceTemplatesInput',
    response: {
      200: 'ListServiceTemplatesOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'List service templates with detail data.',
      operationId: 'ListServiceTemplates',
    },
  })
