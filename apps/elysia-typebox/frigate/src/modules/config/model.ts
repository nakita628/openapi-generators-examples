import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  config_schema_config_schema_json_getResponse200: t.Unknown(),
  config_config_getResponse200: t.Unknown(),
  config_raw_paths_config_raw_paths_getResponse200: t.Unknown(),
  config_raw_config_raw_getResponse200: t.Unknown(),
  config_save_config_save_postQuery: t.Object({ save_option: t.String({ title: 'Save Option' }) }),
  config_save_config_save_postResponse200: t.Unknown(),
  config_set_config_set_putResponse200: t.Unknown(),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
