import { t, type UnwrapSchema } from 'elysia'

export const MedicalconditionModel = {
  getMedicalConditionQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getMedicalConditionSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postMedicalConditionSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postMedicalConditionSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Medical condition name' })),
    psychologicalCondition: t.Optional(
      t.BooleanString({ description: 'Whether it should be a psychological condition' }),
    ),
  }),
} as const

export type MedicalconditionModel = {
  [k in keyof typeof MedicalconditionModel]: UnwrapSchema<(typeof MedicalconditionModel)[k]>
}
