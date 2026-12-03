import { t } from 'elysia'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
        readOnly: true,
      }),
    ),
    parent: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents device relationships, for instance, structure/room to which the device is assigned to.',
  },
)

export const GoogleHomeEnterpriseSdmV1DeviceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
      }),
    ),
    parentRelations: t.Optional(
      t.Array(GoogleHomeEnterpriseSdmV1ParentRelationSchema, {
        description: 'Assignee details of the device.',
      }),
    ),
    traits: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Output only. Device traits.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Device resource represents an instance of enterprise managed device in the property.',
  },
)

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = t.Object(
  {
    command: t.Optional(
      t.String({
        description:
          'The command name to execute, represented by the fully qualified protobuf message name.',
      }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The command message to execute, represented as a Struct.',
      }),
    ),
  },
  { description: 'Request message for SmartDeviceManagementService.ExecuteDeviceCommand' },
)

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The results of executing the command.' }),
    ),
  },
  { description: 'Response message for SmartDeviceManagementService.ExecuteDeviceCommand' },
)

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(
      t.Array(GoogleHomeEnterpriseSdmV1DeviceSchema, { description: 'The list of devices.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token to retrieve the next page of results.' }),
    ),
  },
  { description: 'Response message for SmartDeviceManagementService.ListDevices' },
)

export const GoogleHomeEnterpriseSdmV1RoomSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
        readOnly: true,
      }),
    ),
    traits: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'Room traits.' })),
  },
  {
    description:
      'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
  },
)

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    rooms: t.Optional(
      t.Array(GoogleHomeEnterpriseSdmV1RoomSchema, { description: 'The list of rooms.' }),
    ),
  },
  { description: 'Response message for SmartDeviceManagementService.ListRooms' },
)

export const GoogleHomeEnterpriseSdmV1StructureSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
        readOnly: true,
      }),
    ),
    traits: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'Structure traits.' })),
  },
  {
    description:
      'Structure resource represents an instance of enterprise managed home or hotel room.',
  },
)

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    structures: t.Optional(
      t.Array(GoogleHomeEnterpriseSdmV1StructureSchema, { description: 'The list of structures.' }),
    ),
  },
  { description: 'Response message for SmartDeviceManagementService.ListStructures' },
)
