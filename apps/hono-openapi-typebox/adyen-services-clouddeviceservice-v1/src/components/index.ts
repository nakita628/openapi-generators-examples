import { Type, type Static } from 'typebox'

export const ConnectedDevicesResponseSchema = Type.Object(
  {
    uniqueDeviceIds: Type.Array(Type.String(), {
      description:
        'A list of the unique IDs of the devices that have an active cloud connection. \nThe IDs are payment terminal IDs in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or SDK installation IDs as used in Mobile solutions. ',
    }),
  },
  { ref: 'ConnectedDevicesResponse' },
)

export type ConnectedDevicesResponse = Static<typeof ConnectedDevicesResponseSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const DeviceStatusSchema = Type.Union([Type.Literal('ONLINE'), Type.Literal('OFFLINE')], {
  ref: 'DeviceStatus',
})

export type DeviceStatus = Static<typeof DeviceStatusSchema>

export const DeviceStatusResponseSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'The unique identification of the device. \nThis can be a payment terminal ID in the format _[terminal model]-[serial number]_ (for example, P400‑123456789), or an SDK installation ID as used in Mobile solutions. ',
      }),
    ),
    lastSeenOnlineAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the device last had an active cloud connection, in ISO 8601 format. \nOnly returned when the device is **OFFLINE** and we have a record of the device being connected before. ',
        examples: ['2025-11-05T14:32:11.812Z'],
      }),
    ),
    status: Type.Optional(DeviceStatusSchema),
  },
  { ref: 'DeviceStatusResponse' },
)

export type DeviceStatusResponse = Static<typeof DeviceStatusResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
