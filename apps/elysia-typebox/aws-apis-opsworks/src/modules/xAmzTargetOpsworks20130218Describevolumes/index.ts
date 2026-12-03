import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeVolumesRequestSchema,
  DescribeVolumesResultSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
  VolumeSchema,
  VolumesSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribevolumesModel } from './model'

export const xAmzTargetOpsworks20130218Describevolumes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeVolumesRequest: DescribeVolumesRequestSchema,
    DescribeVolumesResult: DescribeVolumesResultSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
    Volume: VolumeSchema,
    Volumes: VolumesSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeVolumes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribevolumesModel.DescribeVolumesHeaders,
    body: 'DescribeVolumesRequest',
    response: {
      200: 'DescribeVolumesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes an instance\'s Amazon EBS volumes.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeVolumes',
    },
  })
