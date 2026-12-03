import { t, type UnwrapSchema } from 'elysia'

export const VlmModel = {
  get_vlm_monitor_vlm_monitor_getResponse200: t.Unknown(),
  start_vlm_monitor_vlm_monitor_postResponse200: t.Unknown(),
  cancel_vlm_monitor_vlm_monitor_deleteResponse200: t.Unknown(),
} as const

export type VlmModel = { [k in keyof typeof VlmModel]: UnwrapSchema<(typeof VlmModel)[k]> }
