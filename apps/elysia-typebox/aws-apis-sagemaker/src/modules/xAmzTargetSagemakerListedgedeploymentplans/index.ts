import { Elysia } from 'elysia'
import {
  EdgeDeploymentPlanArnSchema,
  EdgeDeploymentPlanSummariesSchema,
  EdgeDeploymentPlanSummarySchema,
  EntityNameSchema,
  IntegerSchema,
  ListEdgeDeploymentPlansRequestSchema,
  ListEdgeDeploymentPlansResponseSchema,
  ListEdgeDeploymentPlansSortBySchema,
  ListMaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListedgedeploymentplansModel } from './model'

export const xAmzTargetSagemakerListedgedeploymentplans = new Elysia()
  .model({
    EdgeDeploymentPlanArn: EdgeDeploymentPlanArnSchema,
    EdgeDeploymentPlanSummaries: EdgeDeploymentPlanSummariesSchema,
    EdgeDeploymentPlanSummary: EdgeDeploymentPlanSummarySchema,
    EntityName: EntityNameSchema,
    Integer: IntegerSchema,
    ListEdgeDeploymentPlansRequest: ListEdgeDeploymentPlansRequestSchema,
    ListEdgeDeploymentPlansResponse: ListEdgeDeploymentPlansResponseSchema,
    ListEdgeDeploymentPlansSortBy: ListEdgeDeploymentPlansSortBySchema,
    ListMaxResults: ListMaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListedgedeploymentplansModel.ListEdgeDeploymentPlansQuery,
    headers: XAmzTargetSagemakerListedgedeploymentplansModel.ListEdgeDeploymentPlansHeaders,
    body: 'ListEdgeDeploymentPlansRequest',
    response: { 200: 'ListEdgeDeploymentPlansResponse' },
    detail: {
      tags: [],
      description: 'Lists all edge deployment plans.',
      operationId: 'ListEdgeDeploymentPlans',
    },
  })
