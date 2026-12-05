import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectedDevicesResponseSchema = z.object({
  uniqueDeviceIds: z
    .array(z.string())
    .meta({
      description:
        'A list of the unique IDs of the devices that have an active cloud connection. \nThe IDs are payment terminal IDs in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or SDK installation IDs as used in Mobile solutions. ',
    }),
})

export type ConnectedDevicesResponse = z.infer<typeof ConnectedDevicesResponseSchema>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const DeviceStatusSchema = z.enum(['ONLINE', 'OFFLINE'])

export type DeviceStatus = z.infer<typeof DeviceStatusSchema>

export const DeviceStatusResponseSchema = z.object({
  deviceId: z
    .string()
    .meta({
      description:
        'The unique identification of the device. \nThis can be a payment terminal ID in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or an SDK installation ID as used in Mobile solutions. ',
    })
    .exactOptional(),
  lastSeenOnlineAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the device last had an active cloud connection, in ISO 8601 format. \nOnly returned when the device is **OFFLINE** and we have a record of the device being connected before. ',
      examples: ['2025-11-05T14:32:11.812Z'],
    })
    .exactOptional(),
  status: DeviceStatusSchema.meta({
    description:
      'Indicates if the device has an active cloud connection. Possible values: \n* **ONLINE** \n* **OFFLINE** ',
  }).exactOptional(),
})

export type DeviceStatusResponse = z.infer<typeof DeviceStatusResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getMerchantsMerchantAccountConnectedDevicesHandler = defineHandler({
  param: z.object({ merchantAccount: z.string() }),
  query: z.object({ store: z.string().exactOptional() }),
  response: ConnectedDevicesResponseSchema,
})

export const postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler = defineHandler({
  param: z.object({ merchantAccount: z.string(), deviceId: z.string() }),
  json: z.string(),
  response: z.string(),
})

export const getMerchantsMerchantAccountDevicesDeviceIdStatusHandler = defineHandler({
  param: z.object({ merchantAccount: z.string(), deviceId: z.string() }),
  response: DeviceStatusResponseSchema,
})

export const postMerchantsMerchantAccountDevicesDeviceIdSyncHandler = defineHandler({
  param: z.object({ merchantAccount: z.string(), deviceId: z.string() }),
  json: z.string(),
  response: z.string(),
})
