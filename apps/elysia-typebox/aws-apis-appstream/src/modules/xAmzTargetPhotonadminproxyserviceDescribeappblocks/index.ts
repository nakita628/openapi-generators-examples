import { Elysia } from 'elysia'
import {
  AppBlockSchema,
  AppBlocksSchema,
  ArnSchema,
  ArnListSchema,
  DescribeAppBlocksRequestSchema,
  DescribeAppBlocksResultSchema,
  IntegerSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  S3LocationSchema,
  ScriptDetailsSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeappblocksModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeappblocks = new Elysia()
  .model({
    AppBlock: AppBlockSchema,
    AppBlocks: AppBlocksSchema,
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    DescribeAppBlocksRequest: DescribeAppBlocksRequestSchema,
    DescribeAppBlocksResult: DescribeAppBlocksResultSchema,
    Integer: IntegerSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    S3Location: S3LocationSchema,
    ScriptDetails: ScriptDetailsSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDescribeappblocksModel.DescribeAppBlocksHeaders,
    body: 'DescribeAppBlocksRequest',
    response: {
      200: 'DescribeAppBlocksResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list that describes one or more app blocks.',
      operationId: 'DescribeAppBlocks',
    },
  })
