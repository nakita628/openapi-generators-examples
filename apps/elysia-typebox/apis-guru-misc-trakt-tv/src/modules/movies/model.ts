import { t, type UnwrapSchema } from 'elysia'

export const MoviesModel = {
  GetTheMostAnticipatedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheWeekendBoxOfficeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostCollectedMoviesParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostCollectedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostPlayedMoviesParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostPlayedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetPopularMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostRecommendedMoviesParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostRecommendedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTrendingMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedMovieTraktIDsParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedMovieTraktIDsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedMoviesParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostWatchedMoviesParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostWatchedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAMovieParams: t.Object({ id: t.String() }),
  GetAMovieHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllMovieAliasesParams: t.Object({ id: t.String() }),
  GetAllMovieAliasesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllMovieCommentsParams: t.Object({
    id: t.String(),
    sort: t.UnionEnum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays'], {
      default: undefined,
    }),
  }),
  GetAllMovieCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListsContainingThisMovieParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['all', 'personal', 'official', 'watchlists', 'recommendations'], {
      default: undefined,
    }),
    sort: t.UnionEnum(['popular', 'likes', 'comments', 'items', 'added', 'updated'], {
      default: undefined,
    }),
  }),
  GetListsContainingThisMovieHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllPeopleForAMovieParams: t.Object({ id: t.String() }),
  GetAllPeopleForAMovieHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetMovieRatingsParams: t.Object({ id: t.String() }),
  GetMovieRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRelatedMoviesParams: t.Object({ id: t.String() }),
  GetRelatedMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllMovieReleasesParams: t.Object({ id: t.String(), country: t.String() }),
  GetAllMovieReleasesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetMovieStatsParams: t.Object({ id: t.String() }),
  GetMovieStatsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetMovieStudiosParams: t.Object({ id: t.String() }),
  GetMovieStudiosHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllMovieTranslationsParams: t.Object({ id: t.String(), language: t.String() }),
  GetAllMovieTranslationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetUsersWatchingRightNowParams: t.Object({ id: t.String() }),
  GetUsersWatchingRightNowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type MoviesModel = { [k in keyof typeof MoviesModel]: UnwrapSchema<(typeof MoviesModel)[k]> }
