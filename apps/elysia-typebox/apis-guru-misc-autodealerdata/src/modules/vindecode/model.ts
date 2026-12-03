import { t, type UnwrapSchema } from 'elysia'

export const VindecodeModel = {
  vinDecode_vinDecode_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    vin: t.String({ title: 'Vin' }),
    passEmpty: t.Optional(t.Boolean({ title: 'Passempty', default: false })),
    includeRecall: t.Optional(t.Boolean({ title: 'Includerecall', default: true })),
  }),
} as const

export type VindecodeModel = {
  [k in keyof typeof VindecodeModel]: UnwrapSchema<(typeof VindecodeModel)[k]>
}
