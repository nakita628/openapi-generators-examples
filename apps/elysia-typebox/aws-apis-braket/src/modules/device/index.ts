import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeviceArnSchema,
  DeviceStatusSchema,
  DeviceTypeSchema,
  GetDeviceResponseSchema,
  InternalServiceExceptionSchema,
  JsonValueSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeviceModel } from './model'

export const device = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeviceArn: DeviceArnSchema,
    DeviceStatus: DeviceStatusSchema,
    DeviceType: DeviceTypeSchema,
    GetDeviceResponse: GetDeviceResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    JsonValue: JsonValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/device/:deviceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.GetDeviceParams,
    headers: DeviceModel.GetDeviceHeaders,
    response: {
      200: 'GetDeviceResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the devices available in Amazon Braket.</p> <note> <p>For backwards compatibility with older versions of BraketSchemas, OpenQASM information is omitted from GetDevice API calls. To get this information the user-agent needs to present a recent version of the BraketSchemas (1.8.0 or later). The Braket SDK automatically reports this for you. If you do not see OpenQASM results in the GetDevice response when using a Braket SDK, you may need to set AWS_EXECUTION_ENV environment variable to configure user-agent. See the code examples provided below for how to do this for the AWS CLI, Boto3, and the Go, Java, and JavaScript/TypeScript SDKs.</p> </note>',
      operationId: 'GetDevice',
    },
  })
