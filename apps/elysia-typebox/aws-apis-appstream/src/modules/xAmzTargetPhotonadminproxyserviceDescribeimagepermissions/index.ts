import { Elysia } from 'elysia'
import {
  AwsAccountIdSchema,
  AwsAccountIdListSchema,
  BooleanObjectSchema,
  DescribeImagePermissionsRequestSchema,
  DescribeImagePermissionsResultSchema,
  ImagePermissionsSchema,
  MaxResultsSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  SharedImagePermissionsSchema,
  SharedImagePermissionsListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeimagepermissions = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    AwsAccountIdList: AwsAccountIdListSchema,
    BooleanObject: BooleanObjectSchema,
    DescribeImagePermissionsRequest: DescribeImagePermissionsRequestSchema,
    DescribeImagePermissionsResult: DescribeImagePermissionsResultSchema,
    ImagePermissions: ImagePermissionsSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SharedImagePermissions: SharedImagePermissionsSchema,
    SharedImagePermissionsList: SharedImagePermissionsListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel.DescribeImagePermissionsQuery,
      headers:
        XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel.DescribeImagePermissionsHeaders,
      body: 'DescribeImagePermissionsRequest',
      response: { 200: 'DescribeImagePermissionsResult', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description:
          'Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. ',
        operationId: 'DescribeImagePermissions',
      },
    },
  )
