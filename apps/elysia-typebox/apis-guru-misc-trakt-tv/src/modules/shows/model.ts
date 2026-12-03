import { t, type UnwrapSchema } from 'elysia'

export const ShowsModel = {
  GetTheMostAnticipatedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostCollectedShowsParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostCollectedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostPlayedShowsParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostPlayedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetPopularShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostRecommendedShowsParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostRecommendedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTrendingShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedShowTraktIDsParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedShowTraktIDsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedShowsParams: t.Object({ start_date: t.String() }),
  GetRecentlyUpdatedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheMostWatchedShowsParams: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'yearly', 'all'], { default: undefined }),
  }),
  GetTheMostWatchedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetASingleShowParams: t.Object({ id: t.String() }),
  GetASingleShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllShowAliasesParams: t.Object({ id: t.String() }),
  GetAllShowAliasesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllShowCertificationsParams: t.Object({ id: t.String() }),
  GetAllShowCertificationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllShowCommentsParams: t.Object({
    id: t.String(),
    sort: t.UnionEnum(
      ['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays', 'watched'],
      { default: undefined },
    ),
  }),
  GetAllShowCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetLastEpisodeParams: t.Object({ id: t.String() }),
  GetLastEpisodeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListsContainingThisShowParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['all', 'personal', 'official', 'watchlists', 'recommendations'], {
      default: undefined,
    }),
    sort: t.UnionEnum(['popular', 'likes', 'comments', 'items', 'added', 'updated'], {
      default: undefined,
    }),
  }),
  GetListsContainingThisShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetNextEpisodeParams: t.Object({ id: t.String() }),
  GetNextEpisodeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllPeopleForAShowParams: t.Object({ id: t.String() }),
  GetAllPeopleForAShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowCollectionProgressParams: t.Object({ id: t.String() }),
  GetShowCollectionProgressQuery: t.Object({
    hidden: t.Optional(t.String()),
    specials: t.Optional(t.String()),
    count_specials: t.Optional(t.String()),
  }),
  GetShowCollectionProgressHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowCollectionProgressBody: t.UnionEnum(['aired', 'collected'], { default: undefined }),
  GetShowWatchedProgressParams: t.Object({ id: t.String() }),
  GetShowWatchedProgressQuery: t.Object({
    hidden: t.Optional(t.String()),
    specials: t.Optional(t.String()),
    count_specials: t.Optional(t.String()),
  }),
  GetShowWatchedProgressHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowWatchedProgressBody: t.UnionEnum(['aired', 'watched'], { default: undefined }),
  ResetShowProgressParams: t.Object({ id: t.String() }),
  ResetShowProgressHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UndoResetShowProgressParams: t.Object({ id: t.String() }),
  UndoResetShowProgressHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowRatingsParams: t.Object({ id: t.String() }),
  GetShowRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRelatedShowsParams: t.Object({ id: t.String() }),
  GetRelatedShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllSeasonsForAShowParams: t.Object({ id: t.String() }),
  GetAllSeasonsForAShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetSingleSeasonForAShowParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetSingleSeasonForAShowQuery: t.Object({ translations: t.Optional(t.String()) }),
  GetSingleSeasonForAShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllSeasonCommentsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    sort: t.UnionEnum(
      ['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays', 'watched'],
      { default: undefined },
    ),
  }),
  GetAllSeasonCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetASingleEpisodeForAShowParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetASingleEpisodeForAShowHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllEpisodeCommentsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
    sort: t.UnionEnum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays'], {
      default: undefined,
    }),
  }),
  GetAllEpisodeCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListsContainingThisEpisodeParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
    type: t.UnionEnum(['all', 'personal', 'official', 'watchlists'], { default: undefined }),
    sort: t.UnionEnum(['popular', 'likes', 'comments', 'items', 'added', 'updated'], {
      default: undefined,
    }),
  }),
  GetListsContainingThisEpisodeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllPeopleForAnEpisodeParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetAllPeopleForAnEpisodeHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetEpisodeRatingsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetEpisodeRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetEpisodeStatsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetEpisodeStatsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllEpisodeTranslationsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
    language: t.String(),
  }),
  GetAllEpisodeTranslationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getShowsByIdSeasonsBySeasonEpisodesByEpisodeWatchingParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  getShowsByIdSeasonsBySeasonEpisodesByEpisodeWatchingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetListsContainingThisSeasonParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    type: t.UnionEnum(['all', 'personal', 'official', 'watchlists'], { default: undefined }),
    sort: t.UnionEnum(['popular', 'likes', 'comments', 'items', 'added', 'updated'], {
      default: undefined,
    }),
  }),
  GetListsContainingThisSeasonHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllPeopleForASeasonParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetAllPeopleForASeasonHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetSeasonRatingsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetSeasonRatingsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetSeasonStatsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetSeasonStatsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllSeasonTranslationsParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
    language: t.String(),
  }),
  GetAllSeasonTranslationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getShowsByIdSeasonsBySeasonWatchingParams: t.Object({
    id: t.String(),
    season: t.Integer({ maximum: 9007199254740991 }),
  }),
  getShowsByIdSeasonsBySeasonWatchingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowStatsParams: t.Object({ id: t.String() }),
  GetShowStatsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowStudiosParams: t.Object({ id: t.String() }),
  GetShowStudiosHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllShowTranslationsParams: t.Object({ id: t.String(), language: t.String() }),
  GetAllShowTranslationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getShowsByIdWatchingParams: t.Object({ id: t.String() }),
  getShowsByIdWatchingHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type ShowsModel = { [k in keyof typeof ShowsModel]: UnwrapSchema<(typeof ShowsModel)[k]> }
