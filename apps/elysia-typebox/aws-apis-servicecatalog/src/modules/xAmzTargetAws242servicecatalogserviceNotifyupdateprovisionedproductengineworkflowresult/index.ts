import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  EngineWorkflowFailureReasonSchema,
  EngineWorkflowStatusSchema,
  EngineWorkflowTokenSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
  OutputKeySchema,
  OutputValueSchema,
  RecordOutputSchema,
  RecordOutputsSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceNotifyupdateprovisionedproductengineworkflowresultModel } from './model'

export const xAmzTargetAws242servicecatalogserviceNotifyupdateprovisionedproductengineworkflowresult =
  new Elysia()
    .model({
      Description: DescriptionSchema,
      EngineWorkflowFailureReason: EngineWorkflowFailureReasonSchema,
      EngineWorkflowStatus: EngineWorkflowStatusSchema,
      EngineWorkflowToken: EngineWorkflowTokenSchema,
      Id: IdSchema,
      IdempotencyToken: IdempotencyTokenSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      NotifyUpdateProvisionedProductEngineWorkflowResultInput:
        NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
      NotifyUpdateProvisionedProductEngineWorkflowResultOutput:
        NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
      OutputKey: OutputKeySchema,
      OutputValue: OutputValueSchema,
      RecordOutput: RecordOutputSchema,
      RecordOutputs: RecordOutputsSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceNotifyupdateprovisionedproductengineworkflowresultModel.NotifyUpdateProvisionedProductEngineWorkflowResultHeaders,
        body: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput',
        response: {
          200: 'NotifyUpdateProvisionedProductEngineWorkflowResultOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description: ' Notifies the result of the update engine execution. ',
          operationId: 'NotifyUpdateProvisionedProductEngineWorkflowResult',
        },
      },
    )
