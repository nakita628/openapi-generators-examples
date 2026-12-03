import { t, type UnwrapSchema } from 'elysia'

export const HardwareModel = {
  collectNowParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  collectNowQuery: t.Object({ monitorClass: t.String() }),
  rediscoverParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  reinitializeParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  removeParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  removeQuery: t.Object({ monitorClass: t.String(), monitorSid: t.String() }),
  resetParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  resetQuery: t.Object({ monitorClass: t.String(), monitorSid: t.String() }),
  getApplicationsQuery: t.Object({
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    sort: t.Optional(t.String({ default: 'name' })),
  }),
  getOneApplicationParams: t.Object({ applicationId: t.String() }),
  getDeviceMonitorsParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getDevicesQuery: t.Object({
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    sort: t.Optional(t.String({ default: 'name' })),
    groupId: t.Optional(t.String()),
    applicationId: t.Optional(t.String()),
    serviceId: t.Optional(t.String()),
  }),
  getDeviceParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getDeviceAgentParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAgentDevicesParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getDeviceParameterHistoryParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getDeviceParameterHistoryQuery: t.Object({
    parameterName: t.String(),
    monitorType: t.String(),
    from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    monitorSid: t.Optional(t.String()),
  }),
  getDeviceEnergyUsageParams: t.Object({
    deviceId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getDeviceEnergyUsageQuery: t.Object({
    rollPeriod: t.Optional(
      t.UnionEnum(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR'], {
        default: 'ONE_DAY',
      }),
    ),
    basis: t.Optional(t.UnionEnum(['MONTHLY', 'DAILY', 'HOURLY'], { default: 'HOURLY' })),
  }),
  getGroupsQuery: t.Object({
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    sort: t.Optional(t.String({ default: 'name' })),
  }),
  getOneGroupParams: t.Object({ groupId: t.String() }),
  updateEnergyCostParams: t.Object({ groupId: t.String() }),
  getHeatingMarginCoverageQuery: t.Object({
    covered: t.Optional(t.Boolean({ default: true })),
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    sort: t.Optional(t.String({ default: 'name' })),
    groupId: t.Optional(t.String()),
    applicationId: t.Optional(t.String()),
    serviceId: t.Optional(t.String()),
  }),
  getHistoryQuery: t.Object({
    groupId: t.Optional(t.String()),
    applicationId: t.Optional(t.String()),
    serviceId: t.Optional(t.String()),
    from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  searchDevicesQuery: t.Object({
    searchTerms: t.String(),
    groupId: t.Optional(t.String()),
    applicationId: t.Optional(t.String()),
    serviceId: t.Optional(t.String()),
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  getServicesQuery: t.Object({
    page: t.Optional(t.String({ default: '0' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    sort: t.Optional(t.String({ default: 'name' })),
  }),
  getOneServiceParams: t.Object({ serviceId: t.String() }),
} as const

export type HardwareModel = {
  [k in keyof typeof HardwareModel]: UnwrapSchema<(typeof HardwareModel)[k]>
}
