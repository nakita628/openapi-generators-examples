import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ComponentArnSchema,
  ComponentSummarySchema,
  ComponentSummaryListSchema,
  DeploymentStatusSchema,
  InternalServerExceptionSchema,
  ListComponentsInputSchema,
  ListComponentsOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  ResourceNameSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListcomponentsModel } from './model'

export const xAmzTargetAwsproton20200720Listcomponents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ComponentArn: ComponentArnSchema,
    ComponentSummary: ComponentSummarySchema,
    ComponentSummaryList: ComponentSummaryListSchema,
    DeploymentStatus: DeploymentStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListComponentsInput: ListComponentsInputSchema,
    ListComponentsOutput: ListComponentsOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    ResourceName: ResourceNameSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.ListComponents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsproton20200720ListcomponentsModel.ListComponentsQuery,
    headers: XAmzTargetAwsproton20200720ListcomponentsModel.ListComponentsHeaders,
    body: 'ListComponentsInput',
    response: {
      200: 'ListComponentsOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>List components with summary data. You can filter the result list by environment, service, or a single service instance.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'ListComponents',
    },
  })
