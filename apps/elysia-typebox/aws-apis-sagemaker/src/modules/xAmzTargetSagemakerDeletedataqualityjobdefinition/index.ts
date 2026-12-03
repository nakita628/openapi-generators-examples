import { Elysia, t } from 'elysia'
import {
  DeleteDataQualityJobDefinitionRequestSchema,
  MonitoringJobDefinitionNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletedataqualityjobdefinitionModel } from './model'

export const xAmzTargetSagemakerDeletedataqualityjobdefinition = new Elysia()
  .model({
    DeleteDataQualityJobDefinitionRequest: DeleteDataQualityJobDefinitionRequestSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerDeletedataqualityjobdefinitionModel.DeleteDataQualityJobDefinitionHeaders,
    body: 'DeleteDataQualityJobDefinitionRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Deletes a data quality monitoring job definition.',
      operationId: 'DeleteDataQualityJobDefinition',
    },
  })
