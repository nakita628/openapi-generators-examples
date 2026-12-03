import { t, type UnwrapSchema } from 'elysia'

export const InternalModel = {
  getInternalNetmonCorrelationQuery: t.Object({ macAddress: t.Optional(t.String()) }),
  getInternalNetmonCorrelationResponse200: t.String({ format: 'byte' }),
} as const

export type InternalModel = {
  [k in keyof typeof InternalModel]: UnwrapSchema<(typeof InternalModel)[k]>
}
