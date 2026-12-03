import { t, type UnwrapSchema } from 'elysia'

export const HeroesModel = {
  get_heroes_by_hero_id_select_matchesParams: t.Object({
    hero_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_heroes_by_hero_id_select_matchupsParams: t.Object({
    hero_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_heroes_by_hero_id_select_durationsParams: t.Object({
    hero_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_heroes_by_hero_id_select_playersParams: t.Object({
    hero_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_heroes_by_hero_id_select_item_popularityParams: t.Object({
    hero_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type HeroesModel = { [k in keyof typeof HeroesModel]: UnwrapSchema<(typeof HeroesModel)[k]> }
