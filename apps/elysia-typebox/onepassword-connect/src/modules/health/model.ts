import { t, type UnwrapSchema } from 'elysia'
import { ServiceDependencySchema } from '../../components/schemas'

export const HealthModel = {
  GetServerHealthResponse200: t.Object({
    name: t.String(),
    version: t.String({ description: "The Connect server's version" }),
    dependencies: t.Optional(t.Array(ServiceDependencySchema)),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
