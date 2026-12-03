import { Elysia, t } from 'elysia'
import {
  DeleteModelQualityJobDefinitionRequestSchema,
  MonitoringJobDefinitionNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelqualityjobdefinitionModel } from './model'

export const xAmzTargetSagemakerDeletemodelqualityjobdefinition = new Elysia()
  .model({
    DeleteModelQualityJobDefinitionRequest: DeleteModelQualityJobDefinitionRequestSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerDeletemodelqualityjobdefinitionModel.DeleteModelQualityJobDefinitionHeaders,
    body: 'DeleteModelQualityJobDefinitionRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Deletes the secified model quality monitoring job definition.',
      operationId: 'DeleteModelQualityJobDefinition',
    },
  })
