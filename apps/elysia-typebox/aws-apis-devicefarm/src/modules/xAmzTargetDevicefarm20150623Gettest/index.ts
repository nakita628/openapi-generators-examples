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
  GetTestRequestSchema,
  GetTestResultSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  TestSchema,
  TestTypeSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GettestModel } from './model'

export const xAmzTargetDevicefarm20150623Gettest = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Counters: CountersSchema,
    DateTime: DateTimeSchema,
    DeviceMinutes: DeviceMinutesSchema,
    Double: DoubleSchema,
    ExecutionResult: ExecutionResultSchema,
    ExecutionStatus: ExecutionStatusSchema,
    GetTestRequest: GetTestRequestSchema,
    GetTestResult: GetTestResultSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    Test: TestSchema,
    TestType: TestTypeSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetTest', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GettestModel.GetTestHeaders,
    body: 'GetTestRequest',
    response: {
      200: 'GetTestResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: { tags: [], description: 'Gets information about a test.', operationId: 'GetTest' },
  })
