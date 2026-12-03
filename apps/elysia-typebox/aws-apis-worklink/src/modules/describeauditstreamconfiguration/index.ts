import { Elysia } from 'elysia'
import {
  AuditStreamArnSchema,
  DescribeAuditStreamConfigurationResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribeauditstreamconfigurationModel } from './model'

export const describeauditstreamconfiguration = new Elysia()
  .model({
    AuditStreamArn: AuditStreamArnSchema,
    DescribeAuditStreamConfigurationResponse: DescribeAuditStreamConfigurationResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeAuditStreamConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeauditstreamconfigurationModel.DescribeAuditStreamConfigurationHeaders,
    body: DescribeauditstreamconfigurationModel.DescribeAuditStreamConfigurationBody,
    response: {
      200: 'DescribeAuditStreamConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Describes the configuration for delivering audit streams to the customer account.',
      operationId: 'DescribeAuditStreamConfiguration',
    },
  })
