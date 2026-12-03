import { t, type UnwrapSchema } from 'elysia'
import { TelemetryDataSchema, UsageSchema } from '../../components/schemas'

export const TelemetryModel = {
  telemetryQuery: t.Object({
    anonymize: t.Optional(t.Boolean()),
    details_level: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    per_collection: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 60 })),
  }),
  telemetryResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(TelemetryDataSchema),
  }),
} as const

export type TelemetryModel = {
  [k in keyof typeof TelemetryModel]: UnwrapSchema<(typeof TelemetryModel)[k]>
}
