import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
          ),
          v.metadata({ readOnly: true }),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Represents device relationships, for instance, structure/room to which the device is assigned to.',
    ),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ParentRelation' }),
)

export type GoogleHomeEnterpriseSdmV1ParentRelation = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema
>

export const GoogleHomeEnterpriseSdmV1DeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
          ),
        ),
        parentRelations: v.pipe(
          v.array(GoogleHomeEnterpriseSdmV1ParentRelationSchema),
          v.description('Assignee details of the device.'),
        ),
        traits: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Output only. Device traits.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Device resource represents an instance of enterprise managed device in the property.',
    ),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1Device' }),
)

export type GoogleHomeEnterpriseSdmV1Device = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1DeviceSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        command: v.pipe(
          v.string(),
          v.description(
            'The command name to execute, represented by the fully qualified protobuf message name.',
          ),
        ),
        params: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('The command message to execute, represented as a Struct.'),
        ),
      }),
    ),
    v.description('Request message for SmartDeviceManagementService.ExecuteDeviceCommand'),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest' }),
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('The results of executing the command.'),
        ),
      }),
    ),
    v.description('Response message for SmartDeviceManagementService.ExecuteDeviceCommand'),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse' }),
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema
>

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        devices: v.pipe(
          v.array(GoogleHomeEnterpriseSdmV1DeviceSchema),
          v.description('The list of devices.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('The pagination token to retrieve the next page of results.'),
        ),
      }),
    ),
    v.description('Response message for SmartDeviceManagementService.ListDevices'),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ListDevicesResponse' }),
)

export type GoogleHomeEnterpriseSdmV1ListDevicesResponse = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema
>

export const GoogleHomeEnterpriseSdmV1RoomSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
          ),
          v.metadata({ readOnly: true }),
        ),
        traits: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Room traits.'),
        ),
      }),
    ),
    v.description(
      'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
    ),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1Room' }),
)

export type GoogleHomeEnterpriseSdmV1Room = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1RoomSchema
>

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        rooms: v.pipe(
          v.array(GoogleHomeEnterpriseSdmV1RoomSchema),
          v.description('The list of rooms.'),
        ),
      }),
    ),
    v.description('Response message for SmartDeviceManagementService.ListRooms'),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ListRoomsResponse' }),
)

export type GoogleHomeEnterpriseSdmV1ListRoomsResponse = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema
>

export const GoogleHomeEnterpriseSdmV1StructureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
          ),
          v.metadata({ readOnly: true }),
        ),
        traits: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Structure traits.'),
        ),
      }),
    ),
    v.description(
      'Structure resource represents an instance of enterprise managed home or hotel room.',
    ),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1Structure' }),
)

export type GoogleHomeEnterpriseSdmV1Structure = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1StructureSchema
>

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        structures: v.pipe(
          v.array(GoogleHomeEnterpriseSdmV1StructureSchema),
          v.description('The list of structures.'),
        ),
      }),
    ),
    v.description('Response message for SmartDeviceManagementService.ListStructures'),
  ),
  v.metadata({ ref: 'GoogleHomeEnterpriseSdmV1ListStructuresResponse' }),
)

export type GoogleHomeEnterpriseSdmV1ListStructuresResponse = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
