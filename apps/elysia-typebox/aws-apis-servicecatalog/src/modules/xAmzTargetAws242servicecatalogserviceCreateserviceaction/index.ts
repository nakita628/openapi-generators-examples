import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CreateServiceActionInputSchema,
  CreateServiceActionOutputSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceActionDefinitionMapSchema,
  ServiceActionDefinitionTypeSchema,
  ServiceActionDefinitionValueSchema,
  ServiceActionDescriptionSchema,
  ServiceActionDetailSchema,
  ServiceActionNameSchema,
  ServiceActionSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateserviceaction = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CreateServiceActionInput: CreateServiceActionInputSchema,
    CreateServiceActionOutput: CreateServiceActionOutputSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ServiceActionDefinitionMap: ServiceActionDefinitionMapSchema,
    ServiceActionDefinitionType: ServiceActionDefinitionTypeSchema,
    ServiceActionDefinitionValue: ServiceActionDefinitionValueSchema,
    ServiceActionDescription: ServiceActionDescriptionSchema,
    ServiceActionDetail: ServiceActionDetailSchema,
    ServiceActionName: ServiceActionNameSchema,
    ServiceActionSummary: ServiceActionSummarySchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceCreateserviceactionModel.CreateServiceActionHeaders,
      body: 'CreateServiceActionInput',
      response: {
        200: 'CreateServiceActionOutput',
        480: 'InvalidParametersException',
        481: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Creates a self-service action.',
        operationId: 'CreateServiceAction',
      },
    },
  )
