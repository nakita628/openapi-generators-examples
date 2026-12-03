import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  isAliveResponse200: t.Object({ status: t.String({ description: 'Always "ok".' }) }),
  isReadyResponse200: t.Object({ status: t.String({ description: 'Always "ok".' }) }),
  isReadyResponse503: t.Object({
    errors: t.Record(t.String(), t.String(), {
      description: 'Errors contains a list of errors that caused the not ready status.',
    }),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
