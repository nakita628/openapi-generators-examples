import { t, type UnwrapSchema } from 'elysia'

export const CqactionsHtmlModel = {
  postCqActionsQuery: t.Object({ authorizableId: t.String(), changelog: t.String() }),
} as const

export type CqactionsHtmlModel = {
  [k in keyof typeof CqactionsHtmlModel]: UnwrapSchema<(typeof CqactionsHtmlModel)[k]>
}
