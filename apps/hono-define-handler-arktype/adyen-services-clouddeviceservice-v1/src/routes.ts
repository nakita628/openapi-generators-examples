import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectedDevicesResponseSchema = type({
  uniqueDeviceIds: type('string[]').describe(
    'A list of the unique IDs of the devices that have an active cloud connection. \nThe IDs are payment terminal IDs in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or SDK installation IDs as used in Mobile solutions. ',
  ),
})

export type ConnectedDevicesResponse = typeof ConnectedDevicesResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const DeviceStatusSchema = type("'ONLINE' | 'OFFLINE'")

export type DeviceStatus = typeof DeviceStatusSchema.infer

export const DeviceStatusResponseSchema = type({
  'deviceId?': type('string').describe(
    'The unique identification of the device. \nThis can be a payment terminal ID in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or an SDK installation ID as used in Mobile solutions. ',
  ),
  'lastSeenOnlineAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the device last had an active cloud connection, in ISO 8601 format. \nOnly returned when the device is **OFFLINE** and we have a record of the device being connected before. ',
  ),
  'status?': DeviceStatusSchema.describe(
    'Indicates if the device has an active cloud connection. Possible values: \n* **ONLINE** \n* **OFFLINE** ',
  ),
})

export type DeviceStatusResponse = typeof DeviceStatusResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getMerchantsMerchantAccountConnectedDevicesHandler = defineHandler({
  param: { '~standard': type({ merchantAccount: 'string' })['~standard'] },
  query: { '~standard': type({ 'store?': 'string' })['~standard'] },
  response: { '~standard': ConnectedDevicesResponseSchema['~standard'] },
})

export const postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler = defineHandler({
  param: { '~standard': type({ merchantAccount: 'string', deviceId: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMerchantsMerchantAccountDevicesDeviceIdStatusHandler = defineHandler({
  param: { '~standard': type({ merchantAccount: 'string', deviceId: 'string' })['~standard'] },
  response: { '~standard': DeviceStatusResponseSchema['~standard'] },
})

export const postMerchantsMerchantAccountDevicesDeviceIdSyncHandler = defineHandler({
  param: { '~standard': type({ merchantAccount: 'string', deviceId: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})
