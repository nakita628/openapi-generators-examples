import { Elysia } from 'elysia'
import {
  CostAllocationTagStatusSchema,
  CostAllocationTagStatusEntrySchema,
  CostAllocationTagStatusListSchema,
  ErrorMessageSchema,
  GenericStringSchema,
  LimitExceededExceptionSchema,
  TagKeySchema,
  UpdateCostAllocationTagsStatusErrorSchema,
  UpdateCostAllocationTagsStatusErrorsSchema,
  UpdateCostAllocationTagsStatusRequestSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceUpdatecostallocationtagsstatusModel } from './model'

export const xAmzTargetAwsinsightsindexserviceUpdatecostallocationtagsstatus = new Elysia()
  .model({
    CostAllocationTagStatus: CostAllocationTagStatusSchema,
    CostAllocationTagStatusEntry: CostAllocationTagStatusEntrySchema,
    CostAllocationTagStatusList: CostAllocationTagStatusListSchema,
    ErrorMessage: ErrorMessageSchema,
    GenericString: GenericStringSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    TagKey: TagKeySchema,
    UpdateCostAllocationTagsStatusError: UpdateCostAllocationTagsStatusErrorSchema,
    UpdateCostAllocationTagsStatusErrors: UpdateCostAllocationTagsStatusErrorsSchema,
    UpdateCostAllocationTagsStatusRequest: UpdateCostAllocationTagsStatusRequestSchema,
    UpdateCostAllocationTagsStatusResponse: UpdateCostAllocationTagsStatusResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsinsightsindexserviceUpdatecostallocationtagsstatusModel.UpdateCostAllocationTagsStatusHeaders,
      body: 'UpdateCostAllocationTagsStatusRequest',
      response: { 200: 'UpdateCostAllocationTagsStatusResponse', 480: 'LimitExceededException' },
      detail: {
        tags: [],
        description:
          "Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't have any effect on the tag status (for example, activating the active tag). ",
        operationId: 'UpdateCostAllocationTagsStatus',
      },
    },
  )
