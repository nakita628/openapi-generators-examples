import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  DescribeLocationSmbRequestSchema,
  DescribeLocationSmbResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  SmbDomainSchema,
  SmbMountOptionsSchema,
  SmbUserSchema,
  SmbVersionSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationsmbModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationsmb = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    DescribeLocationSmbRequest: DescribeLocationSmbRequestSchema,
    DescribeLocationSmbResponse: DescribeLocationSmbResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    SmbDomain: SmbDomainSchema,
    SmbMountOptions: SmbMountOptionsSchema,
    SmbUser: SmbUserSchema,
    SmbVersion: SmbVersionSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationSmb', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationsmbModel.DescribeLocationSmbHeaders,
    body: 'DescribeLocationSmbRequest',
    response: {
      200: 'DescribeLocationSmbResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata, such as the path and user information about an SMB location.',
      operationId: 'DescribeLocationSmb',
    },
  })
