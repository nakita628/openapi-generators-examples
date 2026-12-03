import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectedDevicesResponseSchema = v.partial(
  v.object({
    uniqueDeviceIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of the unique IDs of the devices that have an active cloud connection. \nThe IDs are payment terminal IDs in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or SDK installation IDs as used in Mobile solutions. ',
      ),
    ),
  }),
)

export type ConnectedDevicesResponse = v.InferOutput<typeof ConnectedDevicesResponseSchema>

export const InvalidFieldSchema = v.object({
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
})

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
      instance: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the specific occurrence of the problem if applicable.',
        ),
      ),
      invalidFields: v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Array of fields with validation errors when applicable.'),
      ),
      requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
        ),
      ),
    }),
  ),
  v.description('Standardized error response following RFC-7807 format'),
  v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const DeviceStatusSchema = v.picklist(['ONLINE', 'OFFLINE'])

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const DeviceStatusResponseSchema = v.partial(
  v.object({
    deviceId: v.pipe(
      v.string(),
      v.description(
        'The unique identification of the device. \nThis can be a payment terminal ID in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or an SDK installation ID as used in Mobile solutions. ',
      ),
    ),
    status: v.pipe(
      DeviceStatusSchema,
      v.description(
        'Indicates if the device has an active cloud connection. Possible values: \n* **ONLINE** \n* **OFFLINE** ',
      ),
    ),
  }),
)

export type DeviceStatusResponse = v.InferOutput<typeof DeviceStatusResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getMerchantsMerchantAccountConnectedDevicesHandler = defineHandler({
  param: v.object({ merchantAccount: v.string() }),
  query: v.partial(v.object({ store: v.string() })),
  response: ConnectedDevicesResponseSchema,
})

export const postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler = defineHandler({
  param: v.object({ merchantAccount: v.string(), deviceId: v.string() }),
  json: v.string(),
  response: v.string(),
})

export const getMerchantsMerchantAccountDevicesDeviceIdStatusHandler = defineHandler({
  param: v.object({ merchantAccount: v.string(), deviceId: v.string() }),
  response: DeviceStatusResponseSchema,
})

export const postMerchantsMerchantAccountDevicesDeviceIdSyncHandler = defineHandler({
  param: v.object({ merchantAccount: v.string(), deviceId: v.string() }),
  json: v.string(),
  response: v.string(),
})
