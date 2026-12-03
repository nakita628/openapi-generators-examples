import { t, type UnwrapSchema } from 'elysia'
import { DetectionHardwareSchema } from '../../components/schemas'

export const HardwareModel = {
  probe_hardware_hardware_probe_getQuery: t.Object({
    refresh: t.Optional(t.Boolean({ title: 'Refresh', default: false })),
  }),
  probe_hardware_hardware_probe_getResponse200: t.Array(DetectionHardwareSchema, {
    title: 'Response Probe Hardware Hardware Probe Get',
  }),
  hwaccel_recommendation_hardware_hwaccel_getQuery: t.Object({
    detector: t.Optional(t.Union([t.String(), t.Null()], { title: 'Detector' })),
    codecs: t.Optional(t.Union([t.String(), t.Null()], { title: 'Codecs' })),
  }),
} as const

export type HardwareModel = {
  [k in keyof typeof HardwareModel]: UnwrapSchema<(typeof HardwareModel)[k]>
}
