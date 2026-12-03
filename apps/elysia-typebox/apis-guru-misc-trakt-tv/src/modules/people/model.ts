import { t, type UnwrapSchema } from 'elysia'

export const PeopleModel = {
  GetRecentlyUpdatedPeopleTraktIDsParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedPeopleTraktIDsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedPeopleParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedPeopleHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetASinglePersonParams: t.Object({ id: t.String() }),
  GetASinglePersonHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListsContainingThisPersonParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['all', 'personal', 'official'], { default: undefined }),
    sort: t.UnionEnum(['popular', 'likes', 'comments', 'items', 'added', 'updated'], {
      default: undefined,
    }),
  }),
  GetListsContainingThisPersonHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetMovieCreditsParams: t.Object({ id: t.String() }),
  GetMovieCreditsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowCreditsParams: t.Object({ id: t.String() }),
  GetShowCreditsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
