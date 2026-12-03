import { Elysia } from 'elysia'
import {
  DescribeRuntimeVersionsResponseSchema,
  InternalServerExceptionSchema,
  RuntimeVersionSchema,
  RuntimeVersionListSchema,
  StringSchema,
  TimestampSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { RuntimeVersionsModel } from './model'

export const runtimeVersions = new Elysia()
  .model({
    DescribeRuntimeVersionsResponse: DescribeRuntimeVersionsResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    RuntimeVersion: RuntimeVersionSchema,
    RuntimeVersionList: RuntimeVersionListSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/runtime-versions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RuntimeVersionsModel.DescribeRuntimeVersionsQuery,
    headers: RuntimeVersionsModel.DescribeRuntimeVersionsHeaders,
    body: RuntimeVersionsModel.DescribeRuntimeVersionsBody,
    response: {
      200: 'DescribeRuntimeVersionsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of Synthetics canary runtime versions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      operationId: 'DescribeRuntimeVersions',
    },
  })
