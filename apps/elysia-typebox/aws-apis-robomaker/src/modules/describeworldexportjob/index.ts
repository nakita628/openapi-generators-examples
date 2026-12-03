import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnsSchema,
  ClientRequestTokenSchema,
  CreatedAtSchema,
  DescribeWorldExportJobResponseSchema,
  GenericStringSchema,
  IamRoleSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  OutputLocationSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  WorldExportJobErrorCodeSchema,
  WorldExportJobStatusSchema,
} from '../../components/schemas'
import { DescribeworldexportjobModel } from './model'

export const describeworldexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    Arns: ArnsSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreatedAt: CreatedAtSchema,
    DescribeWorldExportJobResponse: DescribeWorldExportJobResponseSchema,
    GenericString: GenericStringSchema,
    IamRole: IamRoleSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OutputLocation: OutputLocationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldExportJobErrorCode: WorldExportJobErrorCodeSchema,
    WorldExportJobStatus: WorldExportJobStatusSchema,
  })
  .post('/describeWorldExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeworldexportjobModel.DescribeWorldExportJobHeaders,
    body: DescribeworldexportjobModel.DescribeWorldExportJobBody,
    response: {
      200: 'DescribeWorldExportJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Describes a world export job.',
      operationId: 'DescribeWorldExportJob',
    },
  })
