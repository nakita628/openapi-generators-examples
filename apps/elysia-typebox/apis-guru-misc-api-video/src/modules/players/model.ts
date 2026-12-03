import { t, type UnwrapSchema } from 'elysia'

export const PlayersModel = {
  GET_playersQuery: t.Object({
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'updatedAt'], { default: undefined })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETPlayersPlayerIdParams: t.Object({ playerId: t.String() }),
  DELETEPlayersPlayerIdParams: t.Object({ playerId: t.String() }),
  PATCHPlayersPlayerIdParams: t.Object({ playerId: t.String() }),
  POSTPlayersPlayerIdLogoParams: t.Object({ playerId: t.String() }),
  POSTPlayersPlayerIdLogoBody: t.Form({
    file: t.File({
      example: 'mylogo.jpg',
      description: 'The name of the file you want to use for your logo.',
    }),
    link: t.String({
      example: 'path/to/my/logo/mylogo.jpg',
      description: 'The path to the file you want to upload and use as a logo.',
    }),
  }),
  DELETEPlayersPlayerIdLogoParams: t.Object({ playerId: t.String() }),
  DELETEPlayersPlayerIdLogoResponse204: t.Object({}),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
