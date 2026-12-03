import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  DescribeLocationNfsRequestSchema,
  DescribeLocationNfsResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  NfsMountOptionsSchema,
  NfsVersionSchema,
  OnPremConfigSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationnfsModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationnfs = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    DescribeLocationNfsRequest: DescribeLocationNfsRequestSchema,
    DescribeLocationNfsResponse: DescribeLocationNfsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    NfsMountOptions: NfsMountOptionsSchema,
    NfsVersion: NfsVersionSchema,
    OnPremConfig: OnPremConfigSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationNfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationnfsModel.DescribeLocationNfsHeaders,
    body: 'DescribeLocationNfsRequest',
    response: {
      200: 'DescribeLocationNfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata, such as the path information, about an NFS location.',
      operationId: 'DescribeLocationNfs',
    },
  })
