import { Elysia, t } from 'elysia'
import {
  AppNameSchema,
  AppTypeSchema,
  DeleteAppRequestSchema,
  DomainIdSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteappModel } from './model'

export const xAmzTargetSagemakerDeleteapp = new Elysia()
  .model({
    AppName: AppNameSchema,
    AppType: AppTypeSchema,
    DeleteAppRequest: DeleteAppRequestSchema,
    DomainId: DomainIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SpaceName: SpaceNameSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteappModel.DeleteAppHeaders,
    body: 'DeleteAppRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: { tags: [], description: 'Used to stop and delete an app.', operationId: 'DeleteApp' },
  })
