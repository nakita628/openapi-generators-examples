import { t, type UnwrapSchema } from 'elysia'
import { DataRetentionModelSchema } from '../../components/schemas'

export const DataRetentionSettingsModel = {
  get_data_retention_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_data_retention_resourceResponse200: t.Array(DataRetentionModelSchema),
  getData_retention_settingsByLevelByIdParams: t.Object({ level: t.String(), id: t.String() }),
  getData_retention_settingsByLevelByIdHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_data_retention_resourceParams: t.Object({ level: t.String(), id: t.String() }),
  patch_data_retention_resourceParams: t.Object({ level: t.String(), id: t.String() }),
  patch_data_retention_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type DataRetentionSettingsModel = {
  [k in keyof typeof DataRetentionSettingsModel]: UnwrapSchema<
    (typeof DataRetentionSettingsModel)[k]
  >
}
