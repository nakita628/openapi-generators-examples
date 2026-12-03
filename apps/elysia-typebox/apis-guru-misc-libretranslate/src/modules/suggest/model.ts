import { t, type UnwrapSchema } from 'elysia'

export const SuggestModel = { postSuggestBody: t.String({ example: 'es' }) } as const

export type SuggestModel = {
  [k in keyof typeof SuggestModel]: UnwrapSchema<(typeof SuggestModel)[k]>
}
