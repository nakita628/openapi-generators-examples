import { t, type UnwrapSchema } from 'elysia'

export const WikisModel = {
  wiki_readParams: t.Object({ wiki_id: t.String() }),
  wiki_contentParams: t.Object({ wiki_id: t.String() }),
} as const

export type WikisModel = { [k in keyof typeof WikisModel]: UnwrapSchema<(typeof WikisModel)[k]> }
