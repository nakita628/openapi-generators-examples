import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ParentRelation',
    description:
      'Represents device relationships, for instance, structure/room to which the device is assigned to.',
  },
)

export type GoogleHomeEnterpriseSdmV1ParentRelation = Static<
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema
>

export const GoogleHomeEnterpriseSdmV1DeviceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
      }),
    ),
    parentRelations: Type.Optional(
      Type.Array(GoogleHomeEnterpriseSdmV1ParentRelationSchema, {
        description: 'Assignee details of the device.',
      }),
    ),
    traits: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Output only. Device traits.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1Device',
    description:
      'Device resource represents an instance of enterprise managed device in the property.',
  },
)

export type GoogleHomeEnterpriseSdmV1Device = Static<typeof GoogleHomeEnterpriseSdmV1DeviceSchema>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = Type.Object(
  {
    command: Type.Optional(
      Type.String({
        description:
          'The command name to execute, represented by the fully qualified protobuf message name.',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The command message to execute, represented as a Struct.',
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest',
    description: 'Request message for SmartDeviceManagementService.ExecuteDeviceCommand',
  },
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest = Static<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The results of executing the command.',
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse',
    description: 'Response message for SmartDeviceManagementService.ExecuteDeviceCommand',
  },
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse = Static<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema
>

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(GoogleHomeEnterpriseSdmV1DeviceSchema, { description: 'The list of devices.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token to retrieve the next page of results.' }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ListDevicesResponse',
    description: 'Response message for SmartDeviceManagementService.ListDevices',
  },
)

export type GoogleHomeEnterpriseSdmV1ListDevicesResponse = Static<
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema
>

export const GoogleHomeEnterpriseSdmV1RoomSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
        readOnly: true,
      }),
    ),
    traits: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Room traits.',
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1Room',
    description:
      'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
  },
)

export type GoogleHomeEnterpriseSdmV1Room = Static<typeof GoogleHomeEnterpriseSdmV1RoomSchema>

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    rooms: Type.Optional(
      Type.Array(GoogleHomeEnterpriseSdmV1RoomSchema, { description: 'The list of rooms.' }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ListRoomsResponse',
    description: 'Response message for SmartDeviceManagementService.ListRooms',
  },
)

export type GoogleHomeEnterpriseSdmV1ListRoomsResponse = Static<
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema
>

export const GoogleHomeEnterpriseSdmV1StructureSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
        readOnly: true,
      }),
    ),
    traits: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Structure traits.',
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1Structure',
    description:
      'Structure resource represents an instance of enterprise managed home or hotel room.',
  },
)

export type GoogleHomeEnterpriseSdmV1Structure = Static<
  typeof GoogleHomeEnterpriseSdmV1StructureSchema
>

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    structures: Type.Optional(
      Type.Array(GoogleHomeEnterpriseSdmV1StructureSchema, {
        description: 'The list of structures.',
      }),
    ),
  },
  {
    ref: 'GoogleHomeEnterpriseSdmV1ListStructuresResponse',
    description: 'Response message for SmartDeviceManagementService.ListStructures',
  },
)

export type GoogleHomeEnterpriseSdmV1ListStructuresResponse = Static<
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
