import { t, type UnwrapSchema } from 'elysia'

export const LivesModel = {
  get_livesQuery: t.Object({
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
  }),
  get_livesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_livesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_livesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_livesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_livesResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type LivesModel = { [k in keyof typeof LivesModel]: UnwrapSchema<(typeof LivesModel)[k]> }
