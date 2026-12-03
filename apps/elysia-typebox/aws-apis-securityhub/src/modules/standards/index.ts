import { Elysia } from 'elysia'
import {
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  BooleanSchema,
  ControlStatusSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  GetEnabledStandardsResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  RelatedRequirementsListSchema,
  ResourceNotFoundExceptionSchema,
  SeverityRatingSchema,
  StandardSchema,
  StandardsSchema,
  StandardsControlSchema,
  StandardsControlsSchema,
  StandardsInputParameterMapSchema,
  StandardsManagedBySchema,
  StandardsStatusSchema,
  StandardsStatusReasonSchema,
  StandardsSubscriptionSchema,
  StandardsSubscriptionRequestSchema,
  StandardsSubscriptionsSchema,
  StatusReasonCodeSchema,
  TimestampSchema,
  UpdateStandardsControlResponseSchema,
} from '../../components/schemas'
import { StandardsModel } from './model'

export const standards = new Elysia()
  .model({
    BatchDisableStandardsResponse: BatchDisableStandardsResponseSchema,
    BatchEnableStandardsResponse: BatchEnableStandardsResponseSchema,
    Boolean: BooleanSchema,
    ControlStatus: ControlStatusSchema,
    DescribeStandardsControlsResponse: DescribeStandardsControlsResponseSchema,
    DescribeStandardsResponse: DescribeStandardsResponseSchema,
    GetEnabledStandardsResponse: GetEnabledStandardsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    RelatedRequirementsList: RelatedRequirementsListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SeverityRating: SeverityRatingSchema,
    Standard: StandardSchema,
    Standards: StandardsSchema,
    StandardsControl: StandardsControlSchema,
    StandardsControls: StandardsControlsSchema,
    StandardsInputParameterMap: StandardsInputParameterMapSchema,
    StandardsManagedBy: StandardsManagedBySchema,
    StandardsStatus: StandardsStatusSchema,
    StandardsStatusReason: StandardsStatusReasonSchema,
    StandardsSubscription: StandardsSubscriptionSchema,
    StandardsSubscriptionRequest: StandardsSubscriptionRequestSchema,
    StandardsSubscriptions: StandardsSubscriptionsSchema,
    StatusReasonCode: StatusReasonCodeSchema,
    Timestamp: TimestampSchema,
    UpdateStandardsControlResponse: UpdateStandardsControlResponseSchema,
  })
  .post('/standards/deregister', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StandardsModel.BatchDisableStandardsHeaders,
    body: StandardsModel.BatchDisableStandardsBody,
    response: {
      200: 'BatchDisableStandardsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disables the standards specified by the provided <code>StandardsSubscriptionArns</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
      operationId: 'BatchDisableStandards',
    },
  })
  .post('/standards/register', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StandardsModel.BatchEnableStandardsHeaders,
    body: StandardsModel.BatchEnableStandardsBody,
    response: {
      200: 'BatchEnableStandardsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables the standards specified by the provided <code>StandardsArn</code>. To obtain the ARN for a standard, use the <code>DescribeStandards</code> operation.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
      operationId: 'BatchEnableStandards',
    },
  })
  .get('/standards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StandardsModel.DescribeStandardsQuery,
    headers: StandardsModel.DescribeStandardsHeaders,
    response: {
      200: 'DescribeStandardsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the available standards in Security Hub.</p> <p>For each standard, the results include the standard ARN, the name, and a description. </p>',
      operationId: 'DescribeStandards',
    },
  })
  .get('/standards/controls/:StandardsSubscriptionArn', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StandardsModel.DescribeStandardsControlsParams,
    query: StandardsModel.DescribeStandardsControlsQuery,
    headers: StandardsModel.DescribeStandardsControlsHeaders,
    response: {
      200: 'DescribeStandardsControlsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of security standards controls.</p> <p>For each control, the results include information about whether it is currently enabled, the severity, and a link to remediation information.</p>',
      operationId: 'DescribeStandardsControls',
    },
  })
  .post('/standards/get', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: StandardsModel.GetEnabledStandardsQuery,
    headers: StandardsModel.GetEnabledStandardsHeaders,
    body: StandardsModel.GetEnabledStandardsBody,
    response: {
      200: 'GetEnabledStandardsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the standards that are currently enabled.',
      operationId: 'GetEnabledStandards',
    },
  })
  .patch('/standards/control/:StandardsControlArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StandardsModel.UpdateStandardsControlParams,
    headers: StandardsModel.UpdateStandardsControlHeaders,
    body: StandardsModel.UpdateStandardsControlBody,
    response: {
      200: 'UpdateStandardsControlResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Used to control whether an individual security standard control is enabled or disabled.',
      operationId: 'UpdateStandardsControl',
    },
  })
