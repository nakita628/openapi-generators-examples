import { t, type UnwrapSchema } from 'elysia'

export const AdditionsModel = {
  get_additionsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    type: t.Optional(
      t.Array(
        t.UnionEnum(['league', 'match', 'player', 'serie', 'team', 'tournament'], {
          default: undefined,
        }),
        { minItems: 1 },
      ),
    ),
    since: t.Optional(t.Date()),
    videogame: t.Optional(
      t.Array(
        t.Union(
          [
            t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
              description: 'A videogame ID',
              default: undefined,
            }),
            t.UnionEnum(
              [
                'cod-mw',
                'cs-go',
                'dota-2',
                'fifa',
                'league-of-legends',
                'ow',
                'pubg',
                'r6-siege',
                'rl',
                'valorant',
              ],
              { description: 'A videogame slug', default: undefined },
            ),
          ],
          { description: 'A videogame ID or slug' },
        ),
        { minItems: 1 },
      ),
    ),
  }),
  get_additionsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_additionsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_additionsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_additionsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_additionsResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type AdditionsModel = {
  [k in keyof typeof AdditionsModel]: UnwrapSchema<(typeof AdditionsModel)[k]>
}
