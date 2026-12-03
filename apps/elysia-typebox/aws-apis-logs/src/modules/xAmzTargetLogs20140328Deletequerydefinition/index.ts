import { Elysia } from 'elysia'
import {
  DeleteQueryDefinitionRequestSchema,
  DeleteQueryDefinitionResponseSchema,
  InvalidParameterExceptionSchema,
  QueryIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  SuccessSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletequerydefinitionModel } from './model'

export const xAmzTargetLogs20140328Deletequerydefinition = new Elysia()
  .model({
    DeleteQueryDefinitionRequest: DeleteQueryDefinitionRequestSchema,
    DeleteQueryDefinitionResponse: DeleteQueryDefinitionResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    QueryId: QueryIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Success: SuccessSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeletequerydefinitionModel.DeleteQueryDefinitionHeaders,
    body: 'DeleteQueryDefinitionRequest',
    response: {
      200: 'DeleteQueryDefinitionResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details about a saved CloudWatch Logs Insights query.</p> <p>Each <code>DeleteQueryDefinition</code> operation can delete one query definition.</p> <p>You must have the <code>logs:DeleteQueryDefinition</code> permission to be able to perform this operation.</p>',
      operationId: 'DeleteQueryDefinition',
    },
  })
