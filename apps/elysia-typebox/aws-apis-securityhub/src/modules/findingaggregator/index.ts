import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateFindingAggregatorResponseSchema,
  DeleteFindingAggregatorResponseSchema,
  FindingAggregatorSchema,
  FindingAggregatorListSchema,
  GetFindingAggregatorResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ListFindingAggregatorsResponseSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  StringListSchema,
  UpdateFindingAggregatorResponseSchema,
} from '../../components/schemas'
import { FindingaggregatorModel } from './model'

export const findingaggregator = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateFindingAggregatorResponse: CreateFindingAggregatorResponseSchema,
    DeleteFindingAggregatorResponse: DeleteFindingAggregatorResponseSchema,
    FindingAggregator: FindingAggregatorSchema,
    FindingAggregatorList: FindingAggregatorListSchema,
    GetFindingAggregatorResponse: GetFindingAggregatorResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListFindingAggregatorsResponse: ListFindingAggregatorsResponseSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringList: StringListSchema,
    UpdateFindingAggregatorResponse: UpdateFindingAggregatorResponseSchema,
  })
  .post('/findingAggregator/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FindingaggregatorModel.CreateFindingAggregatorHeaders,
    body: FindingaggregatorModel.CreateFindingAggregatorBody,
    response: {
      200: 'CreateFindingAggregatorResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'AccessDeniedException',
      484: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Used to enable finding aggregation. Must be called from the aggregation Region.</p> <p>For more details about cross-Region replication, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html">Configuring finding aggregation</a> in the <i>Security Hub User Guide</i>. </p>',
      operationId: 'CreateFindingAggregator',
    },
  })
  .delete('/findingAggregator/delete/:FindingAggregatorArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FindingaggregatorModel.DeleteFindingAggregatorParams,
    headers: FindingaggregatorModel.DeleteFindingAggregatorHeaders,
    response: {
      200: 'DeleteFindingAggregatorResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'AccessDeniedException',
      484: 'InvalidInputException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a finding aggregator. When you delete the finding aggregator, you stop finding aggregation.</p> <p>When you stop finding aggregation, findings that were already aggregated to the aggregation Region are still visible from the aggregation Region. New findings and finding updates are not aggregated. </p>',
      operationId: 'DeleteFindingAggregator',
    },
  })
  .get('/findingAggregator/get/:FindingAggregatorArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FindingaggregatorModel.GetFindingAggregatorParams,
    headers: FindingaggregatorModel.GetFindingAggregatorHeaders,
    response: {
      200: 'GetFindingAggregatorResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'AccessDeniedException',
      484: 'InvalidInputException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the current finding aggregation configuration.',
      operationId: 'GetFindingAggregator',
    },
  })
  .get('/findingAggregator/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FindingaggregatorModel.ListFindingAggregatorsQuery,
    headers: FindingaggregatorModel.ListFindingAggregatorsHeaders,
    response: {
      200: 'ListFindingAggregatorsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'AccessDeniedException',
      484: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'If finding aggregation is enabled, then <code>ListFindingAggregators</code> returns the ARN of the finding aggregator. You can run this operation from any Region.',
      operationId: 'ListFindingAggregators',
    },
  })
  .patch('/findingAggregator/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FindingaggregatorModel.UpdateFindingAggregatorHeaders,
    body: FindingaggregatorModel.UpdateFindingAggregatorBody,
    response: {
      200: 'UpdateFindingAggregatorResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'AccessDeniedException',
      484: 'InvalidInputException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the finding aggregation configuration. Used to update the Region linking mode and the list of included or excluded Regions. You cannot use <code>UpdateFindingAggregator</code> to change the aggregation Region.</p> <p>You must run <code>UpdateFindingAggregator</code> from the current aggregation Region. </p>',
      operationId: 'UpdateFindingAggregator',
    },
  })
