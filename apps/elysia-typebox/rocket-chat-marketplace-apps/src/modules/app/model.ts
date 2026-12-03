import { t, type UnwrapSchema } from 'elysia'

export const AppModel = {
  getAppIdLogsParams: t.Object({
    id: t.String({ example: 'fc96e832-5472-49e4-aace-1521a7ebeaa6' }),
  }),
  getAppIdLogsQuery: t.Object({
    method: t.Optional(t.String({ example: 'app:construct' })),
    logLevel: t.Optional(t.String({ example: '1' })),
    startDate: t.Optional(t.String({ example: '2025-05-25T06:06:45.954Z' })),
    endDate: t.Optional(t.String({ example: '2025-05-25T06:06:45.954Z' })),
    offset: t.Optional(t.Number({ example: 50 })),
    count: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.String()),
  }),
  getAppIdLogsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAppIdLogsResponse200: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    logs: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          appId: t.Optional(t.String()),
          method: t.Optional(t.String()),
          entries: t.Optional(
            t.Array(
              t.Object({
                caller: t.Optional(t.String()),
                severity: t.Optional(t.String()),
                method: t.Optional(t.String()),
                timestamp: t.Optional(t.String()),
                args: t.Optional(t.Array(t.String())),
              }),
            ),
          ),
          startTime: t.Optional(t.String()),
          endTime: t.Optional(t.String()),
          totalTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _createdAt: t.Optional(t.String()),
          instanceId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getAppIdLogsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getAppIdLogsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAppIdLogsResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type AppModel = { [k in keyof typeof AppModel]: UnwrapSchema<(typeof AppModel)[k]> }
