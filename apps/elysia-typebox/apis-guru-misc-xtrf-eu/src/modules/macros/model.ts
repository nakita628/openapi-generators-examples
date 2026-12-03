import { t, type UnwrapSchema } from 'elysia'

export const MacrosModel = {
  runParams: t.Object({ macroId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type MacrosModel = { [k in keyof typeof MacrosModel]: UnwrapSchema<(typeof MacrosModel)[k]> }
