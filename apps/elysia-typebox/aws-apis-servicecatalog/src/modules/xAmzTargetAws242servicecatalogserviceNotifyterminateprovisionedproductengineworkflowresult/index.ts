import { Elysia } from 'elysia'
import {
  EngineWorkflowFailureReasonSchema,
  EngineWorkflowStatusSchema,
  EngineWorkflowTokenSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceNotifyterminateprovisionedproductengineworkflowresultModel } from './model'

export const xAmzTargetAws242servicecatalogserviceNotifyterminateprovisionedproductengineworkflowresult =
  new Elysia()
    .model({
      EngineWorkflowFailureReason: EngineWorkflowFailureReasonSchema,
      EngineWorkflowStatus: EngineWorkflowStatusSchema,
      EngineWorkflowToken: EngineWorkflowTokenSchema,
      Id: IdSchema,
      IdempotencyToken: IdempotencyTokenSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      NotifyTerminateProvisionedProductEngineWorkflowResultInput:
        NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
      NotifyTerminateProvisionedProductEngineWorkflowResultOutput:
        NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceNotifyterminateprovisionedproductengineworkflowresultModel.NotifyTerminateProvisionedProductEngineWorkflowResultHeaders,
        body: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput',
        response: {
          200: 'NotifyTerminateProvisionedProductEngineWorkflowResultOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description: ' Notifies the result of the terminate engine execution. ',
          operationId: 'NotifyTerminateProvisionedProductEngineWorkflowResult',
        },
      },
    )
