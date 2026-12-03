import { t, type UnwrapSchema } from 'elysia'

export const OpenapiTypeModel = { getOpenapiByTypeParams: t.Object({ type: t.String() }) } as const

export type OpenapiTypeModel = {
  [k in keyof typeof OpenapiTypeModel]: UnwrapSchema<(typeof OpenapiTypeModel)[k]>
}
