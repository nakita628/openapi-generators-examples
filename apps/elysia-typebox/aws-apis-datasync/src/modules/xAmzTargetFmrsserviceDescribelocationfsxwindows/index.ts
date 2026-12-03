import { Elysia } from 'elysia'
import {
  DescribeLocationFsxWindowsRequestSchema,
  DescribeLocationFsxWindowsResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  SmbDomainSchema,
  SmbUserSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationfsxwindowsModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationfsxwindows = new Elysia()
  .model({
    DescribeLocationFsxWindowsRequest: DescribeLocationFsxWindowsRequestSchema,
    DescribeLocationFsxWindowsResponse: DescribeLocationFsxWindowsResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    SmbDomain: SmbDomainSchema,
    SmbUser: SmbUserSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationfsxwindowsModel.DescribeLocationFsxWindowsHeaders,
    body: 'DescribeLocationFsxWindowsRequest',
    response: {
      200: 'DescribeLocationFsxWindowsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Returns metadata about an Amazon FSx for Windows File Server location, such as information about its path.',
      operationId: 'DescribeLocationFsxWindows',
    },
  })
