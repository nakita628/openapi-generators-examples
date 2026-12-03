import { Elysia, t } from 'elysia'
import {
  DeleteModelBiasJobDefinitionRequestSchema,
  MonitoringJobDefinitionNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletemodelbiasjobdefinitionModel } from './model'

export const xAmzTargetSagemakerDeletemodelbiasjobdefinition = new Elysia()
  .model({
    DeleteModelBiasJobDefinitionRequest: DeleteModelBiasJobDefinitionRequestSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerDeletemodelbiasjobdefinitionModel.DeleteModelBiasJobDefinitionHeaders,
    body: 'DeleteModelBiasJobDefinitionRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Deletes an Amazon SageMaker model bias job definition.',
      operationId: 'DeleteModelBiasJobDefinition',
    },
  })
