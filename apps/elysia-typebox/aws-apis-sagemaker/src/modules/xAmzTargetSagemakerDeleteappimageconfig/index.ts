import { Elysia, t } from 'elysia'
import {
  AppImageConfigNameSchema,
  DeleteAppImageConfigRequestSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteappimageconfigModel } from './model'

export const xAmzTargetSagemakerDeleteappimageconfig = new Elysia()
  .model({
    AppImageConfigName: AppImageConfigNameSchema,
    DeleteAppImageConfigRequest: DeleteAppImageConfigRequestSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteAppImageConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteappimageconfigModel.DeleteAppImageConfigHeaders,
    body: 'DeleteAppImageConfigRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Deletes an AppImageConfig.',
      operationId: 'DeleteAppImageConfig',
    },
  })
