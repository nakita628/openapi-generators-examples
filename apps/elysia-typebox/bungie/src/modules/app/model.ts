import { t, type UnwrapSchema } from 'elysia'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../../components/schemas'

export const AppModel = {
  AppGetApplicationApiUsageParams: t.Object({
    applicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AppGetApplicationApiUsageQuery: t.Object({
    end: t.Optional(t.Date()),
    start: t.Optional(t.Date()),
  }),
  AppGetApplicationApiUsageResponse200: t.Object({
    Response: t.Optional(ApplicationsApiUsageSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  AppGetBungieApplicationsResponse200: t.Object({
    Response: t.Optional(t.Array(ApplicationsApplicationSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type AppModel = { [k in keyof typeof AppModel]: UnwrapSchema<(typeof AppModel)[k]> }
