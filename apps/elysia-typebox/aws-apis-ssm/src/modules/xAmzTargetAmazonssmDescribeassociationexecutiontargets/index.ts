import { Elysia } from 'elysia'
import {
  AssociationDoesNotExistSchema,
  AssociationExecutionDoesNotExistSchema,
  AssociationExecutionIdSchema,
  AssociationExecutionTargetSchema,
  AssociationExecutionTargetsFilterSchema,
  AssociationExecutionTargetsFilterKeySchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationExecutionTargetsFilterValueSchema,
  AssociationExecutionTargetsListSchema,
  AssociationIdSchema,
  AssociationResourceIdSchema,
  AssociationResourceTypeSchema,
  AssociationVersionSchema,
  DateTimeSchema,
  DescribeAssociationExecutionTargetsRequestSchema,
  DescribeAssociationExecutionTargetsResultSchema,
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OutputSourceSchema,
  OutputSourceIdSchema,
  OutputSourceTypeSchema,
  StatusNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribeassociationexecutiontargetsModel } from './model'

export const xAmzTargetAmazonssmDescribeassociationexecutiontargets = new Elysia()
  .model({
    AssociationDoesNotExist: AssociationDoesNotExistSchema,
    AssociationExecutionDoesNotExist: AssociationExecutionDoesNotExistSchema,
    AssociationExecutionId: AssociationExecutionIdSchema,
    AssociationExecutionTarget: AssociationExecutionTargetSchema,
    AssociationExecutionTargetsFilter: AssociationExecutionTargetsFilterSchema,
    AssociationExecutionTargetsFilterKey: AssociationExecutionTargetsFilterKeySchema,
    AssociationExecutionTargetsFilterList: AssociationExecutionTargetsFilterListSchema,
    AssociationExecutionTargetsFilterValue: AssociationExecutionTargetsFilterValueSchema,
    AssociationExecutionTargetsList: AssociationExecutionTargetsListSchema,
    AssociationId: AssociationIdSchema,
    AssociationResourceId: AssociationResourceIdSchema,
    AssociationResourceType: AssociationResourceTypeSchema,
    AssociationVersion: AssociationVersionSchema,
    DateTime: DateTimeSchema,
    DescribeAssociationExecutionTargetsRequest: DescribeAssociationExecutionTargetsRequestSchema,
    DescribeAssociationExecutionTargetsResult: DescribeAssociationExecutionTargetsResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OutputSource: OutputSourceSchema,
    OutputSourceId: OutputSourceIdSchema,
    OutputSourceType: OutputSourceTypeSchema,
    StatusName: StatusNameSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribeassociationexecutiontargetsModel.DescribeAssociationExecutionTargetsQuery,
      headers:
        XAmzTargetAmazonssmDescribeassociationexecutiontargetsModel.DescribeAssociationExecutionTargetsHeaders,
      body: 'DescribeAssociationExecutionTargetsRequest',
      response: {
        200: 'DescribeAssociationExecutionTargetsResult',
        480: 'InternalServerError',
        481: 'AssociationDoesNotExist',
        482: 'InvalidNextToken',
        483: 'AssociationExecutionDoesNotExist',
      },
      detail: {
        tags: [],
        description: 'Views information about a specific execution of a specific association.',
        operationId: 'DescribeAssociationExecutionTargets',
      },
    },
  )
