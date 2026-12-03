import { t, type UnwrapSchema } from 'elysia'
import { CollectionsAliasesResponseSchema, UsageSchema } from '../../components/schemas'

export const AliasesModel = {
  get_collections_aliasesResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionsAliasesResponseSchema),
  }),
} as const

export type AliasesModel = {
  [k in keyof typeof AliasesModel]: UnwrapSchema<(typeof AliasesModel)[k]>
}
