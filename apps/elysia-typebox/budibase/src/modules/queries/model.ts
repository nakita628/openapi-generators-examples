import { t, type UnwrapSchema } from 'elysia'

export const QueriesModel = {
  queryExecuteParams: t.Object({ queryId: t.String() }),
  queryExecuteHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  querySearchHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
} as const

export type QueriesModel = {
  [k in keyof typeof QueriesModel]: UnwrapSchema<(typeof QueriesModel)[k]>
}
