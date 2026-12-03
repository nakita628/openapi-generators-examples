import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
        readOnly: true,
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents device relationships, for instance, structure/room to which the device is assigned to.',
  })

export type GoogleHomeEnterpriseSdmV1ParentRelation = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema
>

export const GoogleHomeEnterpriseSdmV1DeviceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
      })
      .exactOptional(),
    parentRelations: z
      .array(GoogleHomeEnterpriseSdmV1ParentRelationSchema)
      .meta({ description: 'Assignee details of the device.' })
      .exactOptional(),
    traits: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Output only. Device traits.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Device resource represents an instance of enterprise managed device in the property.',
  })

export type GoogleHomeEnterpriseSdmV1Device = z.infer<typeof GoogleHomeEnterpriseSdmV1DeviceSchema>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = z
  .object({
    command: z
      .string()
      .meta({
        description:
          'The command name to execute, represented by the fully qualified protobuf message name.',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The command message to execute, represented as a Struct.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SmartDeviceManagementService.ExecuteDeviceCommand' })

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = z
  .object({
    results: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The results of executing the command.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SmartDeviceManagementService.ExecuteDeviceCommand' })

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema
>

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = z
  .object({
    devices: z
      .array(GoogleHomeEnterpriseSdmV1DeviceSchema)
      .meta({ description: 'The list of devices.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token to retrieve the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SmartDeviceManagementService.ListDevices' })

export type GoogleHomeEnterpriseSdmV1ListDevicesResponse = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema
>

export const GoogleHomeEnterpriseSdmV1RoomSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
        readOnly: true,
      })
      .exactOptional(),
    traits: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Room traits.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
  })

export type GoogleHomeEnterpriseSdmV1Room = z.infer<typeof GoogleHomeEnterpriseSdmV1RoomSchema>

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    rooms: z
      .array(GoogleHomeEnterpriseSdmV1RoomSchema)
      .meta({ description: 'The list of rooms.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SmartDeviceManagementService.ListRooms' })

export type GoogleHomeEnterpriseSdmV1ListRoomsResponse = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema
>

export const GoogleHomeEnterpriseSdmV1StructureSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
        readOnly: true,
      })
      .exactOptional(),
    traits: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Structure traits.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Structure resource represents an instance of enterprise managed home or hotel room.',
  })

export type GoogleHomeEnterpriseSdmV1Structure = z.infer<
  typeof GoogleHomeEnterpriseSdmV1StructureSchema
>

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    structures: z
      .array(GoogleHomeEnterpriseSdmV1StructureSchema)
      .meta({ description: 'The list of structures.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SmartDeviceManagementService.ListStructures' })

export type GoogleHomeEnterpriseSdmV1ListStructuresResponse = z.infer<
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/sdm.service':
          'See and/or control the devices that you selected',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/sdm.service':
          'See and/or control the devices that you selected',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleHomeEnterpriseSdmV1RoomSchema,
})

export const postV1NameExecuteCommandHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema,
  response: GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema,
})

export const getV1ParentDevicesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema,
})

export const getV1ParentRoomsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema,
})

export const getV1ParentStructuresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema,
})
