import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  EngineWorkflowFailureReasonSchema,
  EngineWorkflowResourceIdentifierSchema,
  EngineWorkflowStatusSchema,
  EngineWorkflowTokenSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  NotifyProvisionProductEngineWorkflowResultInputSchema,
  NotifyProvisionProductEngineWorkflowResultOutputSchema,
  OutputKeySchema,
  OutputValueSchema,
  RecordOutputSchema,
  RecordOutputsSchema,
  ResourceNotFoundExceptionSchema,
  UniqueTagKeySchema,
  UniqueTagResourceIdentifierSchema,
  UniqueTagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceNotifyprovisionproductengineworkflowresultModel } from './model'

export const xAmzTargetAws242servicecatalogserviceNotifyprovisionproductengineworkflowresult =
  new Elysia()
    .model({
      Description: DescriptionSchema,
      EngineWorkflowFailureReason: EngineWorkflowFailureReasonSchema,
      EngineWorkflowResourceIdentifier: EngineWorkflowResourceIdentifierSchema,
      EngineWorkflowStatus: EngineWorkflowStatusSchema,
      EngineWorkflowToken: EngineWorkflowTokenSchema,
      Id: IdSchema,
      IdempotencyToken: IdempotencyTokenSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      NotifyProvisionProductEngineWorkflowResultInput:
        NotifyProvisionProductEngineWorkflowResultInputSchema,
      NotifyProvisionProductEngineWorkflowResultOutput:
        NotifyProvisionProductEngineWorkflowResultOutputSchema,
      OutputKey: OutputKeySchema,
      OutputValue: OutputValueSchema,
      RecordOutput: RecordOutputSchema,
      RecordOutputs: RecordOutputsSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      UniqueTagKey: UniqueTagKeySchema,
      UniqueTagResourceIdentifier: UniqueTagResourceIdentifierSchema,
      UniqueTagValue: UniqueTagValueSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceNotifyprovisionproductengineworkflowresultModel.NotifyProvisionProductEngineWorkflowResultHeaders,
        body: 'NotifyProvisionProductEngineWorkflowResultInput',
        response: {
          200: 'NotifyProvisionProductEngineWorkflowResultOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description: ' Notifies the result of the provisioning engine execution. ',
          operationId: 'NotifyProvisionProductEngineWorkflowResult',
        },
      },
    )
