import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ConnectedDevicesResponseSchema = Schema.Struct({
  uniqueDeviceIds: Schema.Array(Schema.String).annotate({
    description:
      'A list of the unique IDs of the devices that have an active cloud connection. \nThe IDs are payment terminal IDs in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or SDK installation IDs as used in Mobile solutions. ',
  }),
})

export type ConnectedDevicesResponse = Schema.Schema.Type<typeof ConnectedDevicesResponseSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const DeviceStatusSchema = Schema.Literals(['ONLINE', 'OFFLINE'])

export type DeviceStatus = Schema.Schema.Type<typeof DeviceStatusSchema>

export const DeviceStatusResponseSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identification of the device. \nThis can be a payment terminal ID in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or an SDK installation ID as used in Mobile solutions. ',
    }),
  ),
  lastSeenOnlineAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the device last had an active cloud connection, in ISO 8601 format. \nOnly returned when the device is **OFFLINE** and we have a record of the device being connected before. ',
      jsonSchemaExamples: ['2025-11-05T14:32:11.812Z'],
    }),
  ),
  status: Schema.optionalKey(
    DeviceStatusSchema.annotate({
      description:
        'Indicates if the device has an active cloud connection. Possible values: \n* **ONLINE** \n* **OFFLINE** ',
    }),
  ),
})

export type DeviceStatusResponse = Schema.Schema.Type<typeof DeviceStatusResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getMerchantsMerchantAccountConnectedDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantAccount: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ store: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectedDevicesResponseSchema),
})

export const postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMerchantsMerchantAccountDevicesDeviceIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeviceStatusResponseSchema),
})

export const postMerchantsMerchantAccountDevicesDeviceIdSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})
