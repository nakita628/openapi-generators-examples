import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  DeleteDeviceUsageDataResponseSchema,
  DeleteDeviceUsageDataRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
  describeRoute({
    operationId: 'DeleteDeviceUsageData',
    description:
      "When this action is called for a specified shared device, it allows authorized users to delete the device's entire previous history of voice input data and associated response data. This action can be called once every 24 hours for a specific shared device.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDeviceUsageDataResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'DeviceNotRegisteredException',
        content: { 'application/json': { schema: resolver(DeviceNotRegisteredExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteDeviceUsageData'",
    }),
  ),
  validator('json', DeleteDeviceUsageDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
