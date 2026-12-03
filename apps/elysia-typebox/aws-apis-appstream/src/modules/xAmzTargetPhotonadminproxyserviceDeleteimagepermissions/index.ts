import { Elysia } from 'elysia'
import {
  AwsAccountIdSchema,
  DeleteImagePermissionsRequestSchema,
  DeleteImagePermissionsResultSchema,
  NameSchema,
  ResourceNotAvailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteimagepermissionsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteimagepermissions = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    DeleteImagePermissionsRequest: DeleteImagePermissionsRequestSchema,
    DeleteImagePermissionsResult: DeleteImagePermissionsResultSchema,
    Name: NameSchema,
    ResourceNotAvailableException: ResourceNotAvailableExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDeleteimagepermissionsModel.DeleteImagePermissionsHeaders,
      body: 'DeleteImagePermissionsRequest',
      response: {
        200: 'DeleteImagePermissionsResult',
        480: 'ResourceNotAvailableException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image.',
        operationId: 'DeleteImagePermissions',
      },
    },
  )
