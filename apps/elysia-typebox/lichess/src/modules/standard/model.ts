import { t, type UnwrapSchema } from 'elysia'

export const StandardModel = {
  tablebaseStandardQuery: t.Object({
    fen: t.String(),
    dtc: t.Optional(t.UnionEnum(['never', 'auxiliary', 'always'], { default: undefined })),
  }),
} as const

export type StandardModel = {
  [k in keyof typeof StandardModel]: UnwrapSchema<(typeof StandardModel)[k]>
}
