import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  isReadyResponse200: t.Object({ status: t.Optional(t.String({ description: 'Always "ok".' })) }),
  isReadyResponse503: t.Object({
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
