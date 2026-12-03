import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthResponse200: t.Object({
    version: t.Optional(t.String({ example: 'v2.40.1' })),
    name: t.Optional(t.String({ example: 'GoTrue' })),
    description: t.Optional(
      t.String({ example: 'GoTrue is a user registration and authentication API' }),
    ),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
