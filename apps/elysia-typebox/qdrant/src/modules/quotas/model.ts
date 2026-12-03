import { t, type UnwrapSchema } from 'elysia'
import { QuotaStatusSchema, UsageSchema } from '../../components/schemas'

export const QuotasModel = {
  get_quotasResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(QuotaStatusSchema),
  }),
  update_quotasQuery: t.Object({ wait: t.Optional(t.Boolean({ default: false })) }),
  update_quotasResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
} as const

export type QuotasModel = { [k in keyof typeof QuotasModel]: UnwrapSchema<(typeof QuotasModel)[k]> }
