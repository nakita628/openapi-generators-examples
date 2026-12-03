import { t, type UnwrapSchema } from 'elysia'

export const BranchesModel = {
  getBranchesHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headBranchesHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type BranchesModel = {
  [k in keyof typeof BranchesModel]: UnwrapSchema<(typeof BranchesModel)[k]>
}
