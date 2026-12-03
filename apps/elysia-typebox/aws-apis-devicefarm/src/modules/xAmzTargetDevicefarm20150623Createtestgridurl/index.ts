import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  CreateTestGridUrlRequestSchema,
  CreateTestGridUrlResultSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  NotFoundExceptionSchema,
  SensitiveStringSchema,
  TestGridUrlExpiresInSecondsInputSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623CreatetestgridurlModel } from './model'

export const xAmzTargetDevicefarm20150623Createtestgridurl = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    CreateTestGridUrlRequest: CreateTestGridUrlRequestSchema,
    CreateTestGridUrlResult: CreateTestGridUrlResultSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    SensitiveString: SensitiveStringSchema,
    TestGridUrlExpiresInSecondsInput: TestGridUrlExpiresInSecondsInputSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreatetestgridurlModel.CreateTestGridUrlHeaders,
    body: 'CreateTestGridUrlRequest',
    response: {
      200: 'CreateTestGridUrlResult',
      480: 'NotFoundException',
      481: 'ArgumentException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Creates a signed, short-term URL that can be passed to a Selenium <code>RemoteWebDriver</code> constructor.',
      operationId: 'CreateTestGridUrl',
    },
  })
