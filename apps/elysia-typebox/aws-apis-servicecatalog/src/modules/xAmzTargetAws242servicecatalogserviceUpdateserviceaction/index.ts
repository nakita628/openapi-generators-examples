import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceActionDefinitionMapSchema,
  ServiceActionDefinitionTypeSchema,
  ServiceActionDefinitionValueSchema,
  ServiceActionDescriptionSchema,
  ServiceActionDetailSchema,
  ServiceActionNameSchema,
  ServiceActionSummarySchema,
  UpdateServiceActionInputSchema,
  UpdateServiceActionOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateserviceaction = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceActionDefinitionMap: ServiceActionDefinitionMapSchema,
    ServiceActionDefinitionType: ServiceActionDefinitionTypeSchema,
    ServiceActionDefinitionValue: ServiceActionDefinitionValueSchema,
    ServiceActionDescription: ServiceActionDescriptionSchema,
    ServiceActionDetail: ServiceActionDetailSchema,
    ServiceActionName: ServiceActionNameSchema,
    ServiceActionSummary: ServiceActionSummarySchema,
    UpdateServiceActionInput: UpdateServiceActionInputSchema,
    UpdateServiceActionOutput: UpdateServiceActionOutputSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceUpdateserviceactionModel.UpdateServiceActionHeaders,
      body: 'UpdateServiceActionInput',
      response: {
        200: 'UpdateServiceActionOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Updates a self-service action.',
        operationId: 'UpdateServiceAction',
      },
    },
  )
