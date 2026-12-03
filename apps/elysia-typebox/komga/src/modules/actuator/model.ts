import { t, type UnwrapSchema } from 'elysia'

export const ActuatorModel = { getActuatorInfoResponse200: t.Object({}) } as const

export type ActuatorModel = {
  [k in keyof typeof ActuatorModel]: UnwrapSchema<(typeof ActuatorModel)[k]>
}
