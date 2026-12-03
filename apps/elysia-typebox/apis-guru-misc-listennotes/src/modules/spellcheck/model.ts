import { t, type UnwrapSchema } from 'elysia'

export const SpellcheckModel = {
  spellcheckQuery: t.Object({ q: t.String({ examples: ['evergrand stok'] }) }),
  spellcheckHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type SpellcheckModel = {
  [k in keyof typeof SpellcheckModel]: UnwrapSchema<(typeof SpellcheckModel)[k]>
}
