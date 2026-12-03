import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  toggleSlowRequestLogBody: t.Object(
    { 'log-slow-requests-time-ms': t.Integer({ maximum: 9007199254740991 }) },
    { example: '{"log-slow-requests-time-ms": 2000}\n' },
  ),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
