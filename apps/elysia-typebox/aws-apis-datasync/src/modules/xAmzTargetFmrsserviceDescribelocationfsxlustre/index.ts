import { Elysia } from 'elysia'
import {
  DescribeLocationFsxLustreRequestSchema,
  DescribeLocationFsxLustreResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationfsxlustreModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationfsxlustre = new Elysia()
  .model({
    DescribeLocationFsxLustreRequest: DescribeLocationFsxLustreRequestSchema,
    DescribeLocationFsxLustreResponse: DescribeLocationFsxLustreResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationfsxlustreModel.DescribeLocationFsxLustreHeaders,
    body: 'DescribeLocationFsxLustreRequest',
    response: {
      200: 'DescribeLocationFsxLustreResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Provides details about how an DataSync location for an Amazon FSx for Lustre file system is configured.',
      operationId: 'DescribeLocationFsxLustre',
    },
  })
