import { Elysia } from 'elysia'
import {
  AwsAccountIdSchema,
  BooleanObjectSchema,
  ImagePermissionsSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceNotAvailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateImagePermissionsRequestSchema,
  UpdateImagePermissionsResultSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceUpdateimagepermissionsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceUpdateimagepermissions = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    BooleanObject: BooleanObjectSchema,
    ImagePermissions: ImagePermissionsSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceNotAvailableException: ResourceNotAvailableExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateImagePermissionsRequest: UpdateImagePermissionsRequestSchema,
    UpdateImagePermissionsResult: UpdateImagePermissionsResultSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceUpdateimagepermissionsModel.UpdateImagePermissionsHeaders,
      body: 'UpdateImagePermissionsRequest',
      response: {
        200: 'UpdateImagePermissionsResult',
        480: 'ResourceNotFoundException',
        481: 'ResourceNotAvailableException',
        482: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Adds or updates permissions for the specified private image. ',
        operationId: 'UpdateImagePermissions',
      },
    },
  )
