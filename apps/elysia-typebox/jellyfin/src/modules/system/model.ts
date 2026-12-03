import { t, type UnwrapSchema } from 'elysia'
import {
  BrandingOptionsDtoSchema,
  LogFileSchema,
  ServerConfigurationSchema,
} from '../../components/schemas'

export const SystemModel = {
  GetLogEntriesQuery: t.Object({
    startIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minDate: t.Optional(t.Date()),
    maxDate: t.Optional(t.Date()),
    hasUserId: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    overview: t.Optional(t.String()),
    shortOverview: t.Optional(t.String()),
    type: t.Optional(t.String()),
    itemId: t.Optional(t.String({ format: 'uuid' })),
    username: t.Optional(t.String()),
    severity: t.Optional(
      t.UnionEnum(['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'], {
        default: undefined,
      }),
    ),
    sortBy: t.Optional(
      t.Array(
        t.UnionEnum(
          ['Name', 'Overiew', 'ShortOverview', 'Type', 'DateCreated', 'Username', 'LogSeverity'],
          { description: 'Activity log sorting options.', default: undefined },
        ),
      ),
    ),
    sortOrder: t.Optional(
      t.Array(
        t.UnionEnum(['Ascending', 'Descending'], {
          description: 'An enum representing the sorting order.',
          default: undefined,
        }),
      ),
    ),
  }),
  UpdateConfigurationBody: ServerConfigurationSchema,
  GetNamedConfigurationParams: t.Object({ key: t.String() }),
  GetNamedConfigurationResponse200: t.File(),
  UpdateNamedConfigurationParams: t.Object({ key: t.String() }),
  UpdateNamedConfigurationBody: t.Unknown(),
  UpdateBrandingConfigurationBody: BrandingOptionsDtoSchema,
  GetServerLogsResponse200: t.Array(LogFileSchema),
  GetLogFileQuery: t.Object({ name: t.String() }),
  GetPingSystemResponse200: t.String(),
  PostPingSystemResponse200: t.String(),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
