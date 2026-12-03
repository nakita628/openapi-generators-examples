import { Elysia, t } from 'elysia'
import {
  DeleteStudioLifecycleConfigRequestSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  StudioLifecycleConfigNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletestudiolifecycleconfigModel } from './model'

export const xAmzTargetSagemakerDeletestudiolifecycleconfig = new Elysia()
  .model({
    DeleteStudioLifecycleConfigRequest: DeleteStudioLifecycleConfigRequestSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StudioLifecycleConfigName: StudioLifecycleConfigNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletestudiolifecycleconfigModel.DeleteStudioLifecycleConfigHeaders,
    body: 'DeleteStudioLifecycleConfigRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound', 481: 'ResourceInUse' },
    detail: {
      tags: [],
      description:
        'Deletes the Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles.',
      operationId: 'DeleteStudioLifecycleConfig',
    },
  })
