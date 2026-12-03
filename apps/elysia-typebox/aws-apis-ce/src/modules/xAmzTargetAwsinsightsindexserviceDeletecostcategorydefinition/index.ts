import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteCostCategoryDefinitionRequestSchema,
  DeleteCostCategoryDefinitionResponseSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceDeletecostcategorydefinitionModel } from './model'

export const xAmzTargetAwsinsightsindexserviceDeletecostcategorydefinition = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteCostCategoryDefinitionRequest: DeleteCostCategoryDefinitionRequestSchema,
    DeleteCostCategoryDefinitionResponse: DeleteCostCategoryDefinitionResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ZonedDateTime: ZonedDateTimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsinsightsindexserviceDeletecostcategorydefinitionModel.DeleteCostCategoryDefinitionHeaders,
      body: 'DeleteCostCategoryDefinitionRequest',
      response: {
        200: 'DeleteCostCategoryDefinitionResponse',
        480: 'ResourceNotFoundException',
        481: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a Cost Category. Expenses from this month going forward will no longer be categorized with this Cost Category.',
        operationId: 'DeleteCostCategoryDefinition',
      },
    },
  )
