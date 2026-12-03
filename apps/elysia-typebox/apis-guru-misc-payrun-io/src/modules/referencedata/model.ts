import { t, type UnwrapSchema } from 'elysia'

export const ReferencedataModel = {
  GetJournalExpressionSchemaHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type ReferencedataModel = {
  [k in keyof typeof ReferencedataModel]: UnwrapSchema<(typeof ReferencedataModel)[k]>
}
