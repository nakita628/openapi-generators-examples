import { Hono } from 'hono'
import {
  get3AuthenticationHandler,
  get3AccountAccountIdHandler,
  post3AccountAccountIdFavoriteHandler,
  post3AccountAccountIdWatchlistHandler,
  get3AccountAccountIdFavoriteMoviesHandler,
  get3AccountAccountIdFavoriteTvHandler,
  get3AccountAccountIdListsHandler,
  get3AccountAccountIdRatedMoviesHandler,
  get3AccountAccountIdRatedTvHandler,
  get3AccountAccountIdRatedTvEpisodesHandler,
  get3AccountAccountIdWatchlistMoviesHandler,
  get3AccountAccountIdWatchlistTvHandler,
  get3AuthenticationGuestSessionNewHandler,
  get3AuthenticationTokenNewHandler,
  post3AuthenticationSessionNewHandler,
  post3AuthenticationSessionConvert4Handler,
  post3AuthenticationTokenValidateWithLoginHandler,
  delete3AuthenticationSessionHandler,
  get3CertificationMovieListHandler,
  get3CertificationTvListHandler,
  get3MovieChangesHandler,
  get3PersonChangesHandler,
  get3TvChangesHandler,
  get3CollectionCollectionIdHandler,
  get3CollectionCollectionIdImagesHandler,
  get3CollectionCollectionIdTranslationsHandler,
  get3CompanyCompanyIdHandler,
  get3CompanyCompanyIdAlternativeNamesHandler,
  get3CompanyCompanyIdImagesHandler,
  get3ConfigurationHandler,
  get3ConfigurationCountriesHandler,
  get3ConfigurationJobsHandler,
  get3ConfigurationLanguagesHandler,
  get3ConfigurationPrimaryTranslationsHandler,
  get3ConfigurationTimezonesHandler,
  get3CreditCreditIdHandler,
  get3DiscoverMovieHandler,
  get3DiscoverTvHandler,
  get3FindExternalIdHandler,
  get3GenreMovieListHandler,
  get3GenreTvListHandler,
  get3GuestSessionGuestSessionIdRatedMoviesHandler,
  get3GuestSessionGuestSessionIdRatedTvHandler,
  get3GuestSessionGuestSessionIdRatedTvEpisodesHandler,
  get3KeywordKeywordIdHandler,
  get3KeywordKeywordIdMoviesHandler,
  post3ListListIdAddItemHandler,
  get3ListListIdItemStatusHandler,
  post3ListListIdClearHandler,
  post3ListHandler,
  get3ListListIdHandler,
  delete3ListListIdHandler,
  post3ListListIdRemoveItemHandler,
  get3MovieNowPlayingHandler,
  get3MoviePopularHandler,
  get3MovieTopRatedHandler,
  get3MovieUpcomingHandler,
  get3MovieMovieIdHandler,
  get3MovieMovieIdAccountStatesHandler,
  get3MovieMovieIdAlternativeTitlesHandler,
  get3MovieMovieIdChangesHandler,
  get3MovieMovieIdCreditsHandler,
  get3MovieMovieIdExternalIdsHandler,
  get3MovieMovieIdImagesHandler,
  get3MovieMovieIdKeywordsHandler,
  get3MovieLatestHandler,
  get3MovieMovieIdListsHandler,
  get3MovieMovieIdRecommendationsHandler,
  get3MovieMovieIdReleaseDatesHandler,
  get3MovieMovieIdReviewsHandler,
  get3MovieMovieIdSimilarHandler,
  get3MovieMovieIdTranslationsHandler,
  get3MovieMovieIdVideosHandler,
  get3MovieMovieIdWatchProvidersHandler,
  post3MovieMovieIdRatingHandler,
  delete3MovieMovieIdRatingHandler,
  get3NetworkNetworkIdHandler,
  get3NetworkNetworkIdAlternativeNamesHandler,
  get3NetworkNetworkIdImagesHandler,
  get3PersonPopularHandler,
  get3PersonPersonIdHandler,
  get3PersonPersonIdChangesHandler,
  get3PersonPersonIdCombinedCreditsHandler,
  get3PersonPersonIdExternalIdsHandler,
  get3PersonPersonIdImagesHandler,
  get3PersonLatestHandler,
  get3PersonPersonIdMovieCreditsHandler,
  get3PersonPersonIdTvCreditsHandler,
  get3PersonPersonIdTaggedImagesHandler,
  get3PersonPersonIdTranslationsHandler,
  get3ReviewReviewIdHandler,
  get3SearchCollectionHandler,
  get3SearchCompanyHandler,
  get3SearchKeywordHandler,
  get3SearchMovieHandler,
  get3SearchMultiHandler,
  get3SearchPersonHandler,
  get3SearchTvHandler,
  get3TrendingAllTimeWindowHandler,
  get3TrendingMovieTimeWindowHandler,
  get3TrendingPersonTimeWindowHandler,
  get3TrendingTvTimeWindowHandler,
  get3TvAiringTodayHandler,
  get3TvOnTheAirHandler,
  get3TvPopularHandler,
  get3TvTopRatedHandler,
  get3TvSeriesIdHandler,
  get3TvSeriesIdAccountStatesHandler,
  get3TvSeriesIdAggregateCreditsHandler,
  get3TvSeriesIdAlternativeTitlesHandler,
  get3TvSeriesIdChangesHandler,
  get3TvSeriesIdContentRatingsHandler,
  get3TvSeriesIdCreditsHandler,
  get3TvSeriesIdEpisodeGroupsHandler,
  get3TvSeriesIdExternalIdsHandler,
  get3TvSeriesIdImagesHandler,
  get3TvSeriesIdKeywordsHandler,
  get3TvLatestHandler,
  get3TvSeriesIdListsHandler,
  get3TvSeriesIdRecommendationsHandler,
  get3TvSeriesIdReviewsHandler,
  get3TvSeriesIdScreenedTheatricallyHandler,
  get3TvSeriesIdSimilarHandler,
  get3TvSeriesIdTranslationsHandler,
  get3TvSeriesIdVideosHandler,
  get3TvSeriesIdWatchProvidersHandler,
  post3TvSeriesIdRatingHandler,
  delete3TvSeriesIdRatingHandler,
  get3TvSeriesIdSeasonSeasonNumberHandler,
  get3TvSeriesIdSeasonSeasonNumberAccountStatesHandler,
  get3TvSeriesIdSeasonSeasonNumberAggregateCreditsHandler,
  get3TvSeasonSeasonIdChangesHandler,
  get3TvSeriesIdSeasonSeasonNumberCreditsHandler,
  get3TvSeriesIdSeasonSeasonNumberExternalIdsHandler,
  get3TvSeriesIdSeasonSeasonNumberImagesHandler,
  get3TvSeriesIdSeasonSeasonNumberTranslationsHandler,
  get3TvSeriesIdSeasonSeasonNumberVideosHandler,
  get3TvSeriesIdSeasonSeasonNumberWatchProvidersHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesHandler,
  get3TvEpisodeEpisodeIdChangesHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsHandler,
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosHandler,
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler,
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler,
  get3TvEpisodeGroupTvEpisodeGroupIdHandler,
  get3WatchProvidersRegionsHandler,
  get3WatchProvidersMovieHandler,
  get3WatchProvidersTvHandler,
} from '../routes'

export const _3Handler = new Hono()
  .get(
    '/3/authentication',
    get3AuthenticationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id',
    get3AccountAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/account/:account_id/favorite',
    post3AccountAccountIdFavoriteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/account/:account_id/watchlist',
    post3AccountAccountIdWatchlistHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/favorite/movies',
    get3AccountAccountIdFavoriteMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/favorite/tv',
    get3AccountAccountIdFavoriteTvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/lists',
    get3AccountAccountIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/rated/movies',
    get3AccountAccountIdRatedMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/rated/tv',
    get3AccountAccountIdRatedTvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/rated/tv/episodes',
    get3AccountAccountIdRatedTvEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/watchlist/movies',
    get3AccountAccountIdWatchlistMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/account/:account_id/watchlist/tv',
    get3AccountAccountIdWatchlistTvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/authentication/guest_session/new',
    get3AuthenticationGuestSessionNewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/authentication/token/new',
    get3AuthenticationTokenNewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/authentication/session/new',
    post3AuthenticationSessionNewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/authentication/session/convert/4',
    post3AuthenticationSessionConvert4Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/authentication/token/validate_with_login',
    post3AuthenticationTokenValidateWithLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/3/authentication/session',
    delete3AuthenticationSessionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/certification/movie/list',
    get3CertificationMovieListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/certification/tv/list',
    get3CertificationTvListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/changes',
    get3MovieChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/changes',
    get3PersonChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/changes',
    get3TvChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/collection/:collection_id',
    get3CollectionCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/collection/:collection_id/images',
    get3CollectionCollectionIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/collection/:collection_id/translations',
    get3CollectionCollectionIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/company/:company_id',
    get3CompanyCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/company/:company_id/alternative_names',
    get3CompanyCompanyIdAlternativeNamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/company/:company_id/images',
    get3CompanyCompanyIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration',
    get3ConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration/countries',
    get3ConfigurationCountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration/jobs',
    get3ConfigurationJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration/languages',
    get3ConfigurationLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration/primary_translations',
    get3ConfigurationPrimaryTranslationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/configuration/timezones',
    get3ConfigurationTimezonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/credit/:credit_id',
    get3CreditCreditIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/discover/movie',
    get3DiscoverMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/discover/tv',
    get3DiscoverTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/find/:external_id',
    get3FindExternalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/genre/movie/list',
    get3GenreMovieListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/genre/tv/list',
    get3GenreTvListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/movies',
    get3GuestSessionGuestSessionIdRatedMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/tv',
    get3GuestSessionGuestSessionIdRatedTvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/guest_session/:guest_session_id/rated/tv/episodes',
    get3GuestSessionGuestSessionIdRatedTvEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/keyword/:keyword_id',
    get3KeywordKeywordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/keyword/:keyword_id/movies',
    get3KeywordKeywordIdMoviesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/list/:list_id/add_item',
    post3ListListIdAddItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/list/:list_id/item_status',
    get3ListListIdItemStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/list/:list_id/clear',
    post3ListListIdClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/list',
    post3ListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/list/:list_id',
    get3ListListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/3/list/:list_id',
    delete3ListListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/list/:list_id/remove_item',
    post3ListListIdRemoveItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/now_playing',
    get3MovieNowPlayingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/popular',
    get3MoviePopularHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/top_rated',
    get3MovieTopRatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/upcoming',
    get3MovieUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id',
    get3MovieMovieIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/account_states',
    get3MovieMovieIdAccountStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/alternative_titles',
    get3MovieMovieIdAlternativeTitlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/changes',
    get3MovieMovieIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/credits',
    get3MovieMovieIdCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/external_ids',
    get3MovieMovieIdExternalIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/images',
    get3MovieMovieIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/keywords',
    get3MovieMovieIdKeywordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/latest',
    get3MovieLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/lists',
    get3MovieMovieIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/recommendations',
    get3MovieMovieIdRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/release_dates',
    get3MovieMovieIdReleaseDatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/reviews',
    get3MovieMovieIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/similar',
    get3MovieMovieIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/translations',
    get3MovieMovieIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/videos',
    get3MovieMovieIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/movie/:movie_id/watch/providers',
    get3MovieMovieIdWatchProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/movie/:movie_id/rating',
    post3MovieMovieIdRatingHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/3/movie/:movie_id/rating',
    delete3MovieMovieIdRatingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/network/:network_id',
    get3NetworkNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/network/:network_id/alternative_names',
    get3NetworkNetworkIdAlternativeNamesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/network/:network_id/images',
    get3NetworkNetworkIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/popular',
    get3PersonPopularHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id',
    get3PersonPersonIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/changes',
    get3PersonPersonIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/combined_credits',
    get3PersonPersonIdCombinedCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/external_ids',
    get3PersonPersonIdExternalIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/images',
    get3PersonPersonIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/latest',
    get3PersonLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/movie_credits',
    get3PersonPersonIdMovieCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/tv_credits',
    get3PersonPersonIdTvCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/tagged_images',
    get3PersonPersonIdTaggedImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/person/:person_id/translations',
    get3PersonPersonIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/review/:review_id',
    get3ReviewReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/collection',
    get3SearchCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/company',
    get3SearchCompanyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/keyword',
    get3SearchKeywordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/movie',
    get3SearchMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/multi',
    get3SearchMultiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/person',
    get3SearchPersonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/search/tv',
    get3SearchTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/trending/all/:time_window',
    get3TrendingAllTimeWindowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/trending/movie/:time_window',
    get3TrendingMovieTimeWindowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/trending/person/:time_window',
    get3TrendingPersonTimeWindowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/trending/tv/:time_window',
    get3TrendingTvTimeWindowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/airing_today',
    get3TvAiringTodayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/on_the_air',
    get3TvOnTheAirHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/popular',
    get3TvPopularHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/top_rated',
    get3TvTopRatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id',
    get3TvSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/account_states',
    get3TvSeriesIdAccountStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/aggregate_credits',
    get3TvSeriesIdAggregateCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/alternative_titles',
    get3TvSeriesIdAlternativeTitlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/changes',
    get3TvSeriesIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/content_ratings',
    get3TvSeriesIdContentRatingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/credits',
    get3TvSeriesIdCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/episode_groups',
    get3TvSeriesIdEpisodeGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/external_ids',
    get3TvSeriesIdExternalIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/images',
    get3TvSeriesIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/keywords',
    get3TvSeriesIdKeywordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/latest',
    get3TvLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/lists',
    get3TvSeriesIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/recommendations',
    get3TvSeriesIdRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/reviews',
    get3TvSeriesIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/screened_theatrically',
    get3TvSeriesIdScreenedTheatricallyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/similar',
    get3TvSeriesIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/translations',
    get3TvSeriesIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/videos',
    get3TvSeriesIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/watch/providers',
    get3TvSeriesIdWatchProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3/tv/:series_id/rating',
    post3TvSeriesIdRatingHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/3/tv/:series_id/rating',
    delete3TvSeriesIdRatingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number',
    get3TvSeriesIdSeasonSeasonNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/account_states',
    get3TvSeriesIdSeasonSeasonNumberAccountStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/aggregate_credits',
    get3TvSeriesIdSeasonSeasonNumberAggregateCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/season/:season_id/changes',
    get3TvSeasonSeasonIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/credits',
    get3TvSeriesIdSeasonSeasonNumberCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/external_ids',
    get3TvSeriesIdSeasonSeasonNumberExternalIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/images',
    get3TvSeriesIdSeasonSeasonNumberImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/translations',
    get3TvSeriesIdSeasonSeasonNumberTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/videos',
    get3TvSeriesIdSeasonSeasonNumberVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/watch/providers',
    get3TvSeriesIdSeasonSeasonNumberWatchProvidersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/account_states',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/episode/:episode_id/changes',
    get3TvEpisodeEpisodeIdChangesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/credits',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/external_ids',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/images',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/translations',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/videos',
    get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/3/tv/episode_group/:tv_episode_group_id',
    get3TvEpisodeGroupTvEpisodeGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/watch/providers/regions',
    get3WatchProvidersRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/watch/providers/movie',
    get3WatchProvidersMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3/watch/providers/tv',
    get3WatchProvidersTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
