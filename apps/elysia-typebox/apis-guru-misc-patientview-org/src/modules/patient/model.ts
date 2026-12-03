import { t, type UnwrapSchema } from 'elysia'

export const PatientModel = {
  getBasicPatientDetailsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type PatientModel = {
  [k in keyof typeof PatientModel]: UnwrapSchema<(typeof PatientModel)[k]>
}
