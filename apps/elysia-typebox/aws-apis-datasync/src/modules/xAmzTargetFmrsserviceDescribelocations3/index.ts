import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  DescribeLocationS3RequestSchema,
  DescribeLocationS3ResponseSchema,
  IamRoleArnSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  S3ConfigSchema,
  S3StorageClassSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocations3Model } from './model'

export const xAmzTargetFmrsserviceDescribelocations3 = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    DescribeLocationS3Request: DescribeLocationS3RequestSchema,
    DescribeLocationS3Response: DescribeLocationS3ResponseSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    S3Config: S3ConfigSchema,
    S3StorageClass: S3StorageClassSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationS3', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocations3Model.DescribeLocationS3Headers,
    body: 'DescribeLocationS3Request',
    response: {
      200: 'DescribeLocationS3Response',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata, such as bucket name, about an Amazon S3 bucket location.',
      operationId: 'DescribeLocationS3',
    },
  })
