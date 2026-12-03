import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  CountersSchema,
  DateTimeSchema,
  DeviceMinutesSchema,
  DoubleSchema,
  ExecutionResultSchema,
  ExecutionStatusSchema,
  GetSuiteRequestSchema,
  GetSuiteResultSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  SuiteSchema,
  TestTypeSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetsuiteModel } from './model'

export const xAmzTargetDevicefarm20150623Getsuite = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Counters: CountersSchema,
    DateTime: DateTimeSchema,
    DeviceMinutes: DeviceMinutesSchema,
    Double: DoubleSchema,
    ExecutionResult: ExecutionResultSchema,
    ExecutionStatus: ExecutionStatusSchema,
    GetSuiteRequest: GetSuiteRequestSchema,
    GetSuiteResult: GetSuiteResultSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    Suite: SuiteSchema,
    TestType: TestTypeSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetSuite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetsuiteModel.GetSuiteHeaders,
    body: 'GetSuiteRequest',
    response: {
      200: 'GetSuiteResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: { tags: [], description: 'Gets information about a suite.', operationId: 'GetSuite' },
  })
