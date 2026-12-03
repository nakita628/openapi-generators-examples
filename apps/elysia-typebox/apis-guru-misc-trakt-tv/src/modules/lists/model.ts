import { t, type UnwrapSchema } from 'elysia'

export const ListsModel = {
  GetPopularListsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTrendingListsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllListCommentsParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    sort: t.UnionEnum(['newest', 'oldest', 'likes', 'replies'], { default: undefined }),
  }),
  GetAllListCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetItemsOnAListParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['movie', 'show', 'season', 'episode', 'person'], { default: undefined }),
  }),
  GetItemsOnAListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllUsersWhoLikedAListParams: t.Object({ id: t.String() }),
  GetAllUsersWhoLikedAListHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
