import { Elysia } from 'elysia'
import {
  ApplicationSchema,
  ApplicationsSchema,
  ArnSchema,
  ArnListSchema,
  BooleanSchema,
  DescribeApplicationsRequestSchema,
  DescribeApplicationsResultSchema,
  IntegerSchema,
  MetadataSchema,
  OperationNotPermittedExceptionSchema,
  PlatformTypeSchema,
  PlatformsSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  S3LocationSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeapplicationsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeapplications = new Elysia()
  .model({
    Application: ApplicationSchema,
    Applications: ApplicationsSchema,
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    Boolean: BooleanSchema,
    DescribeApplicationsRequest: DescribeApplicationsRequestSchema,
    DescribeApplicationsResult: DescribeApplicationsResultSchema,
    Integer: IntegerSchema,
    Metadata: MetadataSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PlatformType: PlatformTypeSchema,
    Platforms: PlatformsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    S3Location: S3LocationSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDescribeapplicationsModel.DescribeApplicationsHeaders,
    body: 'DescribeApplicationsRequest',
    response: {
      200: 'DescribeApplicationsResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list that describes one or more applications.',
      operationId: 'DescribeApplications',
    },
  })
