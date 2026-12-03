import { t, type UnwrapSchema } from 'elysia'

export const AliasesModel = {
  getAliasParams: t.Object({ aliasName: t.String() }),
  upsertAliasParams: t.Object({ aliasName: t.String() }),
  deleteAliasParams: t.Object({ aliasName: t.String() }),
} as const

export type AliasesModel = {
  [k in keyof typeof AliasesModel]: UnwrapSchema<(typeof AliasesModel)[k]>
}
