import { t, type UnwrapSchema } from 'elysia'

export const FormModel = {
  encoding_formBody: t.Form({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(t.Form({ foo: t.Optional(t.String()), bar: t.Optional(t.String()) })),
  }),
} as const

export type FormModel = { [k in keyof typeof FormModel]: UnwrapSchema<(typeof FormModel)[k]> }
