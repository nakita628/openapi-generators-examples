import { t, type UnwrapSchema } from 'elysia'

export const SuggestModel = {
  idQuery: t.Object({ q: t.String(), source: t.UnionEnum(['NSIDC', 'ADE'], { default: 'NSIDC' }) }),
} as const

export type SuggestModel = {
  [k in keyof typeof SuggestModel]: UnwrapSchema<(typeof SuggestModel)[k]>
}
