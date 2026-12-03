import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = type({
  'displayName?': type('string').describe(
    'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
  ),
  'parent?': type('string').describe(
    'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
  ),
}).describe(
  'Represents device relationships, for instance, structure/room to which the device is assigned to.',
)

export type GoogleHomeEnterpriseSdmV1ParentRelation =
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema.infer

export const GoogleHomeEnterpriseSdmV1DeviceSchema = type({
  'name?': type('string').describe(
    'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
  ),
  'parentRelations?': type(GoogleHomeEnterpriseSdmV1ParentRelationSchema)
    .array()
    .describe('Assignee details of the device.'),
  'traits?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Output only. Device traits.',
  ),
  'type?': type('string').describe(
    'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
  ),
}).describe('Device resource represents an instance of enterprise managed device in the property.')

export type GoogleHomeEnterpriseSdmV1Device = typeof GoogleHomeEnterpriseSdmV1DeviceSchema.infer

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = type({
  'command?': type('string').describe(
    'The command name to execute, represented by the fully qualified protobuf message name.',
  ),
  'params?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The command message to execute, represented as a Struct.',
  ),
}).describe('Request message for SmartDeviceManagementService.ExecuteDeviceCommand')

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequest =
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema.infer

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = type({
  'results?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The results of executing the command.',
  ),
}).describe('Response message for SmartDeviceManagementService.ExecuteDeviceCommand')

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponse =
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema.infer

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = type({
  'devices?': type(GoogleHomeEnterpriseSdmV1DeviceSchema).array().describe('The list of devices.'),
  'nextPageToken?': type('string').describe(
    'The pagination token to retrieve the next page of results.',
  ),
}).describe('Response message for SmartDeviceManagementService.ListDevices')

export type GoogleHomeEnterpriseSdmV1ListDevicesResponse =
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema.infer

export const GoogleHomeEnterpriseSdmV1RoomSchema = type({
  'name?': type('string').describe(
    'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
  ),
  'traits?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Room traits.',
  ),
}).describe(
  'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
)

export type GoogleHomeEnterpriseSdmV1Room = typeof GoogleHomeEnterpriseSdmV1RoomSchema.infer

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
  ),
  'rooms?': type(GoogleHomeEnterpriseSdmV1RoomSchema).array().describe('The list of rooms.'),
}).describe('Response message for SmartDeviceManagementService.ListRooms')

export type GoogleHomeEnterpriseSdmV1ListRoomsResponse =
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema.infer

export const GoogleHomeEnterpriseSdmV1StructureSchema = type({
  'name?': type('string').describe(
    'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
  ),
  'traits?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Structure traits.',
  ),
}).describe('Structure resource represents an instance of enterprise managed home or hotel room.')

export type GoogleHomeEnterpriseSdmV1Structure =
  typeof GoogleHomeEnterpriseSdmV1StructureSchema.infer

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
  ),
  'structures?': type(GoogleHomeEnterpriseSdmV1StructureSchema)
    .array()
    .describe('The list of structures.'),
}).describe('Response message for SmartDeviceManagementService.ListStructures')

export type GoogleHomeEnterpriseSdmV1ListStructuresResponse =
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleHomeEnterpriseSdmV1RoomSchema['~standard'] },
})

export const postV1NameExecuteCommandHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema['~standard'] },
  response: {
    '~standard': GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema['~standard'],
  },
})

export const getV1ParentDevicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema['~standard'] },
})

export const getV1ParentRoomsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema['~standard'] },
})

export const getV1ParentStructuresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema['~standard'] },
})
