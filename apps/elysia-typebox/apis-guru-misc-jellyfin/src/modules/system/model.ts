import { t, type UnwrapSchema } from 'elysia'
import { LogFileSchema, WakeOnLanInfoSchema } from '../../components/schemas'

export const SystemModel = {
  GetLogEntriesQuery: t.Object({
    startIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minDate: t.Optional(
      t.Union([t.Date({ description: 'Optional. The minimum date. Format = ISO.' }), t.Null()]),
    ),
    hasUserId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter log entries if it has user id, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetNamedConfigurationParams: t.Object({ key: t.String({ description: 'Configuration key.' }) }),
  GetNamedConfigurationResponse200: t.File(),
  UpdateNamedConfigurationParams: t.Object({
    key: t.String({ description: 'Configuration key.' }),
  }),
  GetServerLogsResponse200: t.Array(LogFileSchema),
  GetLogFileQuery: t.Object({
    name: t.String({ description: 'The name of the log file to get.' }),
  }),
  GetPingSystemResponse200: t.String(),
  PostPingSystemResponse200: t.String(),
  GetWakeOnLanInfoResponse200: t.Array(WakeOnLanInfoSchema),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
