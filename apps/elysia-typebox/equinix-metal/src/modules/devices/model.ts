import { t, type UnwrapSchema } from 'elysia'
import { FindTrafficTimeframeParameterSchema } from '../../components/schemas'

export const DevicesModel = {
  findDeviceByIdParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateDeviceParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  updateDeviceQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteDeviceParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  deleteDeviceQuery: t.Object({ force_delete: t.Optional(t.Boolean()) }),
  performActionParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findInstanceBandwidthParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findInstanceBandwidthQuery: t.Object({ from: t.String(), until: t.String() }),
  getBgpNeighborDataParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  getBgpNeighborDataQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findBgpSessionsParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findBgpSessionsQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  createBgpSessionParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  createBgpSessionQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findDeviceCustomdataParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  captureScreenshotParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  getDeviceHealthRollupParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceEventsParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getDeviceFirmwareSetsParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findIPAssignmentsParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findIPAssignmentsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createIPAssignmentParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  createIPAssignmentQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findDeviceMetadataByIDParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceSSHKeysParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceSSHKeysQuery: t.Object({
    'Search string': t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
  }),
  findTrafficParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findTrafficQuery: t.Object({
    direction: t.UnionEnum(['inbound', 'outbound'], { default: undefined }),
    interval: t.Optional(
      t.UnionEnum(
        [
          'minute',
          'hour',
          'day',
          'week',
          'month',
          'year',
          'hour_of_day',
          'day_of_week',
          'day_of_month',
          'month_of_year',
        ],
        { default: undefined },
      ),
    ),
    bucket: t.Optional(t.UnionEnum(['internal', 'external'], { default: undefined })),
    timeframe: t.Optional(FindTrafficTimeframeParameterSchema),
  }),
  findDeviceUsagesParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findDeviceUsagesQuery: t.Object({
    'created[after]': t.Optional(t.String()),
    'created[before]': t.Optional(t.String()),
  }),
  findDeviceUserdataByIDParams: t.Object({ instance_id: t.String({ format: 'uuid' }) }),
  findIPAssignmentCustomdataParams: t.Object({
    instance_id: t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
