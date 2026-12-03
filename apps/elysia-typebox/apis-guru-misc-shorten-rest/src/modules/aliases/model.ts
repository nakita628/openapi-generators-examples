import { t, type UnwrapSchema } from 'elysia'

export const AliasesModel = {
  GetAliasQuery: t.Object({
    domainName: t.Optional(t.String({ default: 'short.fyi' })),
    aliasName: t.String(),
  }),
  UpdateAliasQuery: t.Object({
    domainName: t.Optional(t.String({ default: 'short.fyi' })),
    aliasName: t.String(),
  }),
  CreateAliasQuery: t.Object({
    domainName: t.Optional(t.String({ default: 'short.fyi' })),
    aliasName: t.Optional(t.String({ default: '@rnd' })),
  }),
  DeleteAliasQuery: t.Object({
    domainName: t.Optional(t.String({ default: 'short.fyi' })),
    aliasName: t.String(),
  }),
  GetAliasesQuery: t.Object({
    domainName: t.Optional(t.String({ default: 'short.fyi' })),
    continueFrom: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
  }),
} as const

export type AliasesModel = {
  [k in keyof typeof AliasesModel]: UnwrapSchema<(typeof AliasesModel)[k]>
}
