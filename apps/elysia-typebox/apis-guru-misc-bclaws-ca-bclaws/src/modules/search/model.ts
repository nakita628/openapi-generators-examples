import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchByAspectIdFullsearchParams: t.Object({
    aspectId: t.UnionEnum(
      ['complete', 'corpreg', 'bcgaz1', 'bcgaz2', 'oic', 'psl', 'ecb', 'hscr', 'arch_oic'],
      { default: 'complete' },
    ),
  }),
  getSearchByAspectIdFullsearchQuery: t.Object({
    q: t.String({ default: 'water' }),
    s: t.String({ default: '0' }),
    e: t.Integer({ maximum: 9007199254740991, default: 20 }),
    nFrag: t.Integer({ maximum: 9007199254740991, default: 5 }),
    lFrag: t.Integer({ maximum: 9007199254740991, default: 100 }),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
