import { Elysia, t } from 'elysia'
import {
  DeleteModelExplainabilityJobDefinitionRequestSchema,
  MonitoringJobDefinitionNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelexplainabilityjobdefinitionModel } from './model'

export const xAmzTargetSagemakerDeletemodelexplainabilityjobdefinition = new Elysia()
  .model({
    DeleteModelExplainabilityJobDefinitionRequest:
      DeleteModelExplainabilityJobDefinitionRequestSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerDeletemodelexplainabilityjobdefinitionModel.DeleteModelExplainabilityJobDefinitionHeaders,
      body: 'DeleteModelExplainabilityJobDefinitionRequest',
      response: { 200: t.Void(), 480: 'ResourceNotFound' },
      detail: {
        tags: [],
        description: 'Deletes an Amazon SageMaker model explainability job definition.',
        operationId: 'DeleteModelExplainabilityJobDefinition',
      },
    },
  )
