import { Elysia } from 'elysia'
import {
  ContributorInsightsActionSchema,
  ContributorInsightsStatusSchema,
  IndexNameSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  TableNameSchema,
  UpdateContributorInsightsInputSchema,
  UpdateContributorInsightsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810UpdatecontributorinsightsModel } from './model'

export const xAmzTargetDynamodb20120810Updatecontributorinsights = new Elysia()
  .model({
    ContributorInsightsAction: ContributorInsightsActionSchema,
    ContributorInsightsStatus: ContributorInsightsStatusSchema,
    IndexName: IndexNameSchema,
    InternalServerError: InternalServerErrorSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TableName: TableNameSchema,
    UpdateContributorInsightsInput: UpdateContributorInsightsInputSchema,
    UpdateContributorInsightsOutput: UpdateContributorInsightsOutputSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDynamodb20120810UpdatecontributorinsightsModel.UpdateContributorInsightsHeaders,
    body: 'UpdateContributorInsightsInput',
    response: {
      200: 'UpdateContributorInsightsOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table.',
      operationId: 'UpdateContributorInsights',
    },
  })
