import { Elysia } from 'elysia'
import {
  DescribeDeviceRequestSchema,
  DescribeDeviceResponseSchema,
  DeviceArnSchema,
  DeviceDescriptionSchema,
  EdgeModelSchema,
  EdgeModelsSchema,
  EdgeVersionSchema,
  EntityNameSchema,
  IntegerSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  ThingNameSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribedeviceModel } from './model'

export const xAmzTargetSagemakerDescribedevice = new Elysia()
  .model({
    DescribeDeviceRequest: DescribeDeviceRequestSchema,
    DescribeDeviceResponse: DescribeDeviceResponseSchema,
    DeviceArn: DeviceArnSchema,
    DeviceDescription: DeviceDescriptionSchema,
    EdgeModel: EdgeModelSchema,
    EdgeModels: EdgeModelsSchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    Integer: IntegerSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    ThingName: ThingNameSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribedeviceModel.DescribeDeviceHeaders,
    body: 'DescribeDeviceRequest',
    response: { 200: 'DescribeDeviceResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes the device.', operationId: 'DescribeDevice' },
  })
