import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getV1ValidationSingleQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    email: t.String(),
    key: t.String(),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
