import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  DoubleSchema,
  GetTestGridSessionRequestSchema,
  GetTestGridSessionResultSchema,
  InternalServiceExceptionSchema,
  NotFoundExceptionSchema,
  ResourceIdSchema,
  StringSchema,
  TestGridSessionSchema,
  TestGridSessionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GettestgridsessionModel } from './model'

export const xAmzTargetDevicefarm20150623Gettestgridsession = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    Double: DoubleSchema,
    GetTestGridSessionRequest: GetTestGridSessionRequestSchema,
    GetTestGridSessionResult: GetTestGridSessionResultSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceId: ResourceIdSchema,
    String: StringSchema,
    TestGridSession: TestGridSessionSchema,
    TestGridSessionStatus: TestGridSessionStatusSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GettestgridsessionModel.GetTestGridSessionHeaders,
    body: 'GetTestGridSessionRequest',
    response: {
      200: 'GetTestGridSessionResult',
      480: 'NotFoundException',
      481: 'ArgumentException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>A session is an instance of a browser created through a <code>RemoteWebDriver</code> with the URL from <a>CreateTestGridUrlResult$url</a>. You can use the following to look up sessions:</p> <ul> <li> <p>The session ARN (<a>GetTestGridSessionRequest$sessionArn</a>).</p> </li> <li> <p>The project ARN and a session ID (<a>GetTestGridSessionRequest$projectArn</a> and <a>GetTestGridSessionRequest$sessionId</a>).</p> </li> </ul> <p/>',
      operationId: 'GetTestGridSession',
    },
  })
