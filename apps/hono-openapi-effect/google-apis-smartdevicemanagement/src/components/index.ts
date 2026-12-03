import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Represents device relationships, for instance, structure/room to which the device is assigned to.',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ParentRelation' })

export type GoogleHomeEnterpriseSdmV1ParentRelation = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema
>

export const GoogleHomeEnterpriseSdmV1DeviceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
    }),
  ),
  parentRelations: Schema.optionalKey(
    Schema.Array(GoogleHomeEnterpriseSdmV1ParentRelationSchema).annotate({
      description: 'Assignee details of the device.',
    }),
  ),
  traits: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Output only. Device traits.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Device resource represents an instance of enterprise managed device in the property.',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1Device' })

export type GoogleHomeEnterpriseSdmV1Device = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1DeviceSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = Schema.Struct({
  command: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The command name to execute, represented by the fully qualified protobuf message name.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The command message to execute, represented as a Struct.' }),
  ),
})
  .annotate({
    description: 'Request message for SmartDeviceManagementService.ExecuteDeviceCommand',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest' })

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The results of executing the command.' }),
  ),
})
  .annotate({
    description: 'Response message for SmartDeviceManagementService.ExecuteDeviceCommand',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse' })

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema
>

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(GoogleHomeEnterpriseSdmV1DeviceSchema).annotate({
      description: 'The list of devices.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pagination token to retrieve the next page of results.',
    }),
  ),
})
  .annotate({ description: 'Response message for SmartDeviceManagementService.ListDevices' })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ListDevicesResponse' })

export type GoogleHomeEnterpriseSdmV1ListDevicesResponse = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema
>

export const GoogleHomeEnterpriseSdmV1RoomSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
      readOnly: true,
    }),
  ),
  traits: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Room traits.' }),
  ),
})
  .annotate({
    description:
      'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1Room' })

export type GoogleHomeEnterpriseSdmV1Room = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1RoomSchema
>

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  rooms: Schema.optionalKey(
    Schema.Array(GoogleHomeEnterpriseSdmV1RoomSchema).annotate({
      description: 'The list of rooms.',
    }),
  ),
})
  .annotate({ description: 'Response message for SmartDeviceManagementService.ListRooms' })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ListRoomsResponse' })

export type GoogleHomeEnterpriseSdmV1ListRoomsResponse = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema
>

export const GoogleHomeEnterpriseSdmV1StructureSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
      readOnly: true,
    }),
  ),
  traits: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Structure traits.' }),
  ),
})
  .annotate({
    description:
      'Structure resource represents an instance of enterprise managed home or hotel room.',
  })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1Structure' })

export type GoogleHomeEnterpriseSdmV1Structure = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1StructureSchema
>

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  structures: Schema.optionalKey(
    Schema.Array(GoogleHomeEnterpriseSdmV1StructureSchema).annotate({
      description: 'The list of structures.',
    }),
  ),
})
  .annotate({ description: 'Response message for SmartDeviceManagementService.ListStructures' })
  .annotate({ identifier: 'GoogleHomeEnterpriseSdmV1ListStructuresResponse' })

export type GoogleHomeEnterpriseSdmV1ListStructuresResponse = Schema.Schema.Type<
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
