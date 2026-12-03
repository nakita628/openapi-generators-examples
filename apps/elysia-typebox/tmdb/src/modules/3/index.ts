import { Elysia } from 'elysia'
import { _3Model } from './model'

export const _3 = new Elysia()
  .get('/3/authentication', () => { throw new Error('Not implemented') }, {
    response: {
      200: _3Model.authenticationValidateKeyResponse200,
      401: _3Model.authenticationValidateKeyResponse401,
    },
    detail: {
      tags: [],
      summary: 'Validate Key',
      description: "Test your API Key to see if it's valid.",
      operationId: 'authentication-validate-key',
    },
  })
  .get('/3/account/:account_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountDetailsParams,
    query: _3Model.accountDetailsQuery,
    response: { 200: _3Model.accountDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get the public details of an account on TMDB.',
      operationId: 'account-details',
    },
  })
  .post('/3/account/:account_id/favorite', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountAddFavoriteParams,
    query: _3Model.accountAddFavoriteQuery,
    body: _3Model.accountAddFavoriteBody,
    response: { 200: _3Model.accountAddFavoriteResponse200 },
    detail: {
      tags: [],
      summary: 'Add Favorite',
      description: 'Mark a movie or TV show as a favourite.',
      operationId: 'account-add-favorite',
    },
  })
  .post('/3/account/:account_id/watchlist', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountAddToWatchlistParams,
    query: _3Model.accountAddToWatchlistQuery,
    body: _3Model.accountAddToWatchlistBody,
    response: { 200: _3Model.accountAddToWatchlistResponse200 },
    detail: {
      tags: [],
      summary: 'Add To Watchlist',
      description: 'Add a movie or TV show to your watchlist.',
      operationId: 'account-add-to-watchlist',
    },
  })
  .get('/3/account/:account_id/favorite/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountGetFavoritesParams,
    query: _3Model.accountGetFavoritesQuery,
    response: { 200: _3Model.accountGetFavoritesResponse200 },
    detail: {
      tags: [],
      summary: 'Favorite Movies',
      description: 'Get a users list of favourite movies.',
      operationId: 'account-get-favorites',
    },
  })
  .get('/3/account/:account_id/favorite/tv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountFavoriteTvParams,
    query: _3Model.accountFavoriteTvQuery,
    response: { 200: _3Model.accountFavoriteTvResponse200 },
    detail: {
      tags: [],
      summary: 'Favorite TV',
      description: 'Get a users list of favourite TV shows.',
      operationId: 'account-favorite-tv',
    },
  })
  .get('/3/account/:account_id/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountListsParams,
    query: _3Model.accountListsQuery,
    response: { 200: _3Model.accountListsResponse200 },
    detail: {
      tags: [],
      summary: 'Lists',
      description: 'Get a users list of custom lists.',
      operationId: 'account-lists',
    },
  })
  .get('/3/account/:account_id/rated/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountRatedMoviesParams,
    query: _3Model.accountRatedMoviesQuery,
    response: { 200: _3Model.accountRatedMoviesResponse200 },
    detail: {
      tags: [],
      summary: 'Rated Movies',
      description: 'Get a users list of rated movies.',
      operationId: 'account-rated-movies',
    },
  })
  .get('/3/account/:account_id/rated/tv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountRatedTvParams,
    query: _3Model.accountRatedTvQuery,
    response: { 200: _3Model.accountRatedTvResponse200 },
    detail: {
      tags: [],
      summary: 'Rated TV',
      description: 'Get a users list of rated TV shows.',
      operationId: 'account-rated-tv',
    },
  })
  .get('/3/account/:account_id/rated/tv/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountRatedTvEpisodesParams,
    query: _3Model.accountRatedTvEpisodesQuery,
    response: { 200: _3Model.accountRatedTvEpisodesResponse200 },
    detail: {
      tags: [],
      summary: 'Rated TV Episodes',
      description: 'Get a users list of rated TV episodes.',
      operationId: 'account-rated-tv-episodes',
    },
  })
  .get('/3/account/:account_id/watchlist/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountWatchlistMoviesParams,
    query: _3Model.accountWatchlistMoviesQuery,
    response: { 200: _3Model.accountWatchlistMoviesResponse200 },
    detail: {
      tags: [],
      summary: 'Watchlist Movies',
      description: 'Get a list of movies added to a users watchlist.',
      operationId: 'account-watchlist-movies',
    },
  })
  .get('/3/account/:account_id/watchlist/tv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.accountWatchlistTvParams,
    query: _3Model.accountWatchlistTvQuery,
    response: { 200: _3Model.accountWatchlistTvResponse200 },
    detail: {
      tags: [],
      summary: 'Watchlist TV',
      description: 'Get a list of TV shows added to a users watchlist.',
      operationId: 'account-watchlist-tv',
    },
  })
  .get('/3/authentication/guest_session/new', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.authenticationCreateGuestSessionResponse200 },
    detail: {
      tags: [],
      summary: 'Create Guest Session',
      operationId: 'authentication-create-guest-session',
    },
  })
  .get('/3/authentication/token/new', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.authenticationCreateRequestTokenResponse200 },
    detail: {
      tags: [],
      summary: 'Create Request Token',
      operationId: 'authentication-create-request-token',
    },
  })
  .post('/3/authentication/session/new', ({ body }) => { throw new Error('Not implemented') }, {
    body: _3Model.authenticationCreateSessionBody,
    response: { 200: _3Model.authenticationCreateSessionResponse200 },
    detail: { tags: [], summary: 'Create Session', operationId: 'authentication-create-session' },
  })
  .post('/3/authentication/session/convert/4', ({ body }) => { throw new Error('Not implemented') }, {
    body: _3Model.authenticationCreateSessionFromV4TokenBody,
    response: { 200: _3Model.authenticationCreateSessionFromV4TokenResponse200 },
    detail: {
      tags: [],
      summary: 'Create Session (from v4 token)',
      operationId: 'authentication-create-session-from-v4-token',
    },
  })
  .post('/3/authentication/token/validate_with_login', ({ body }) => { throw new Error('Not implemented') }, {
    body: _3Model.authenticationCreateSessionFromLoginBody,
    response: { 200: _3Model.authenticationCreateSessionFromLoginResponse200 },
    detail: {
      tags: [],
      summary: 'Create Session (with login)',
      description:
        'This method allows an application to validate a request token by entering a username and password.',
      operationId: 'authentication-create-session-from-login',
    },
  })
  .delete('/3/authentication/session', ({ body }) => { throw new Error('Not implemented') }, {
    body: _3Model.authenticationDeleteSessionBody,
    response: { 200: _3Model.authenticationDeleteSessionResponse200 },
    detail: { tags: [], summary: 'Delete Session', operationId: 'authentication-delete-session' },
  })
  .get('/3/certification/movie/list', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.certificationMovieListResponse200 },
    detail: {
      tags: [],
      summary: 'Movie Certifications',
      description:
        'Get an up to date list of the officially supported movie certifications on TMDB.',
      operationId: 'certification-movie-list',
    },
  })
  .get('/3/certification/tv/list', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.certificationsTvListResponse200 },
    detail: { tags: [], summary: 'TV Certifications', operationId: 'certifications-tv-list' },
  })
  .get('/3/movie/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.changesMovieListQuery,
    response: { 200: _3Model.changesMovieListResponse200 },
    detail: {
      tags: [],
      summary: 'Movie List',
      description:
        'Get a list of all of the movie ids that have been changed in the past 24 hours.',
      operationId: 'changes-movie-list',
    },
  })
  .get('/3/person/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.changesPeopleListQuery,
    response: { 200: _3Model.changesPeopleListResponse200 },
    detail: { tags: [], summary: 'People List', operationId: 'changes-people-list' },
  })
  .get('/3/tv/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.changesTvListQuery,
    response: { 200: _3Model.changesTvListResponse200 },
    detail: { tags: [], summary: 'TV List', operationId: 'changes-tv-list' },
  })
  .get('/3/collection/:collection_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.collectionDetailsParams,
    query: _3Model.collectionDetailsQuery,
    response: { 200: _3Model.collectionDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get collection details by ID.',
      operationId: 'collection-details',
    },
  })
  .get('/3/collection/:collection_id/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.collectionImagesParams,
    query: _3Model.collectionImagesQuery,
    response: { 200: _3Model.collectionImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the images that belong to a collection.',
      operationId: 'collection-images',
    },
  })
  .get('/3/collection/:collection_id/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.collectionTranslationsParams,
    response: { 200: _3Model.collectionTranslationsResponse200 },
    detail: { tags: [], summary: 'Translations', operationId: 'collection-translations' },
  })
  .get('/3/company/:company_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.companyDetailsParams,
    response: { 200: _3Model.companyDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get the company details by ID.',
      operationId: 'company-details',
    },
  })
  .get('/3/company/:company_id/alternative_names', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.companyAlternativeNamesParams,
    response: { 200: _3Model.companyAlternativeNamesResponse200 },
    detail: {
      tags: [],
      summary: 'Alternative Names',
      description: 'Get the company details by ID.',
      operationId: 'company-alternative-names',
    },
  })
  .get('/3/company/:company_id/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.companyImagesParams,
    response: { 200: _3Model.companyImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the company logos by id.',
      operationId: 'company-images',
    },
  })
  .get('/3/configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.configurationDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Query the API configuration details.',
      operationId: 'configuration-details',
    },
  })
  .get('/3/configuration/countries', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.configurationCountriesQuery,
    response: { 200: _3Model.configurationCountriesResponse200 },
    detail: {
      tags: [],
      summary: 'Countries',
      description: 'Get the list of countries (ISO 3166-1 tags) used throughout TMDB.',
      operationId: 'configuration-countries',
    },
  })
  .get('/3/configuration/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.configurationJobsResponse200 },
    detail: {
      tags: [],
      summary: 'Jobs',
      description: 'Get the list of the jobs and departments we use on TMDB.',
      operationId: 'configuration-jobs',
    },
  })
  .get('/3/configuration/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.configurationLanguagesResponse200 },
    detail: {
      tags: [],
      summary: 'Languages',
      description: 'Get the list of languages (ISO 639-1 tags) used throughout TMDB.',
      operationId: 'configuration-languages',
    },
  })
  .get('/3/configuration/primary_translations', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.configurationPrimaryTranslationsResponse200 },
    detail: {
      tags: [],
      summary: 'Primary Translations',
      description: 'Get a list of the officially supported translations on TMDB.',
      operationId: 'configuration-primary-translations',
    },
  })
  .get('/3/configuration/timezones', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.configurationTimezonesResponse200 },
    detail: {
      tags: [],
      summary: 'Timezones',
      description: 'Get the list of timezones used throughout TMDB.',
      operationId: 'configuration-timezones',
    },
  })
  .get('/3/credit/:credit_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.creditDetailsParams,
    query: _3Model.creditDetailsQuery,
    response: { 200: _3Model.creditDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get a movie or TV credit details by ID.',
      operationId: 'credit-details',
    },
  })
  .get('/3/discover/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.discoverMovieQuery,
    response: { 200: _3Model.discoverMovieResponse200 },
    detail: {
      tags: [],
      summary: 'Movie',
      description: 'Find movies using over 30 filters and sort options.',
      operationId: 'discover-movie',
    },
  })
  .get('/3/discover/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.discoverTvQuery,
    response: { 200: _3Model.discoverTvResponse200 },
    detail: {
      tags: [],
      summary: 'TV',
      description: 'Find TV shows using over 30 filters and sort options.',
      operationId: 'discover-tv',
    },
  })
  .get('/3/find/:external_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.findByIdParams,
    query: _3Model.findByIdQuery,
    response: { 200: _3Model.findByIdResponse200 },
    detail: {
      tags: [],
      summary: 'Find By ID',
      description: "Find data by external ID's.",
      operationId: 'find-by-id',
    },
  })
  .get('/3/genre/movie/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.genreMovieListQuery,
    response: { 200: _3Model.genreMovieListResponse200 },
    detail: {
      tags: [],
      summary: 'Movie List',
      description: 'Get the list of official genres for movies.',
      operationId: 'genre-movie-list',
    },
  })
  .get('/3/genre/tv/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.genreTvListQuery,
    response: { 200: _3Model.genreTvListResponse200 },
    detail: {
      tags: [],
      summary: 'TV List',
      description: 'Get the list of official genres for TV shows.',
      operationId: 'genre-tv-list',
    },
  })
  .get('/3/guest_session/:guest_session_id/rated/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.guestSessionRatedMoviesParams,
    query: _3Model.guestSessionRatedMoviesQuery,
    response: { 200: _3Model.guestSessionRatedMoviesResponse200 },
    detail: {
      tags: [],
      summary: 'Rated Movies',
      description: 'Get the rated movies for a guest session.',
      operationId: 'guest-session-rated-movies',
    },
  })
  .get('/3/guest_session/:guest_session_id/rated/tv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.guestSessionRatedTvParams,
    query: _3Model.guestSessionRatedTvQuery,
    response: { 200: _3Model.guestSessionRatedTvResponse200 },
    detail: {
      tags: [],
      summary: 'Rated TV',
      description: 'Get the rated TV shows for a guest session.',
      operationId: 'guest-session-rated-tv',
    },
  })
  .get('/3/guest_session/:guest_session_id/rated/tv/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.guestSessionRatedTvEpisodesParams,
    query: _3Model.guestSessionRatedTvEpisodesQuery,
    response: { 200: _3Model.guestSessionRatedTvEpisodesResponse200 },
    detail: {
      tags: [],
      summary: 'Rated TV Episodes',
      description: 'Get the rated TV episodes for a guest session.',
      operationId: 'guest-session-rated-tv-episodes',
    },
  })
  .get('/3/keyword/:keyword_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.keywordDetailsParams,
    response: { 200: _3Model.keywordDetailsResponse200 },
    detail: { tags: [], summary: 'Details', operationId: 'keyword-details' },
  })
  .get('/3/keyword/:keyword_id/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.keywordMoviesParams,
    query: _3Model.keywordMoviesQuery,
    response: { 200: _3Model.keywordMoviesResponse200 },
    detail: { tags: [], summary: 'Movies', operationId: 'keyword-movies' },
  })
  .post('/3/list/:list_id/add_item', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.listAddMovieParams,
    query: _3Model.listAddMovieQuery,
    body: _3Model.listAddMovieBody,
    response: { 200: _3Model.listAddMovieResponse200 },
    detail: {
      tags: [],
      summary: 'Add Movie',
      description: 'Add a movie to a list.',
      operationId: 'list-add-movie',
    },
  })
  .get('/3/list/:list_id/item_status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.listCheckItemStatusParams,
    query: _3Model.listCheckItemStatusQuery,
    response: { 200: _3Model.listCheckItemStatusResponse200 },
    detail: {
      tags: [],
      summary: 'Check Item Status',
      description: 'Use this method to check if an item has already been added to the list.',
      operationId: 'list-check-item-status',
    },
  })
  .post('/3/list/:list_id/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.listClearParams,
    query: _3Model.listClearQuery,
    response: { 200: _3Model.listClearResponse200 },
    detail: {
      tags: [],
      summary: 'Clear',
      description: 'Clear all items from a list.',
      operationId: 'list-clear',
    },
  })
  .post('/3/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: _3Model.listCreateQuery,
    body: _3Model.listCreateBody,
    response: { 200: _3Model.listCreateResponse200 },
    detail: { tags: [], summary: 'Create', operationId: 'list-create' },
  })
  .get('/3/list/:list_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.listDetailsParams,
    query: _3Model.listDetailsQuery,
    response: { 200: _3Model.listDetailsResponse200 },
    detail: { tags: [], summary: 'Details', operationId: 'list-details' },
  })
  .delete('/3/list/:list_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.listDeleteParams,
    query: _3Model.listDeleteQuery,
    response: { 200: _3Model.listDeleteResponse200 },
    detail: {
      tags: [],
      summary: 'Delete',
      description: 'Delete a list.',
      operationId: 'list-delete',
    },
  })
  .post('/3/list/:list_id/remove_item', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.listRemoveMovieParams,
    query: _3Model.listRemoveMovieQuery,
    body: _3Model.listRemoveMovieBody,
    response: { 200: _3Model.listRemoveMovieResponse200 },
    detail: {
      tags: [],
      summary: 'Remove Movie',
      description: 'Remove a movie from a list.',
      operationId: 'list-remove-movie',
    },
  })
  .get('/3/movie/now_playing', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.movieNowPlayingListQuery,
    response: { 200: _3Model.movieNowPlayingListResponse200 },
    detail: {
      tags: [],
      summary: 'Now Playing',
      description: 'Get a list of movies that are currently in theatres.',
      operationId: 'movie-now-playing-list',
    },
  })
  .get('/3/movie/popular', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.moviePopularListQuery,
    response: { 200: _3Model.moviePopularListResponse200 },
    detail: {
      tags: [],
      summary: 'Popular',
      description: 'Get a list of movies ordered by popularity.',
      operationId: 'movie-popular-list',
    },
  })
  .get('/3/movie/top_rated', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.movieTopRatedListQuery,
    response: { 200: _3Model.movieTopRatedListResponse200 },
    detail: {
      tags: [],
      summary: 'Top Rated',
      description: 'Get a list of movies ordered by rating.',
      operationId: 'movie-top-rated-list',
    },
  })
  .get('/3/movie/upcoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.movieUpcomingListQuery,
    response: { 200: _3Model.movieUpcomingListResponse200 },
    detail: {
      tags: [],
      summary: 'Upcoming',
      description: 'Get a list of movies that are being released soon.',
      operationId: 'movie-upcoming-list',
    },
  })
  .get('/3/movie/:movie_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieDetailsParams,
    query: _3Model.movieDetailsQuery,
    response: { 200: _3Model.movieDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get the top level details of a movie by ID.',
      operationId: 'movie-details',
    },
  })
  .get('/3/movie/:movie_id/account_states', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieAccountStatesParams,
    query: _3Model.movieAccountStatesQuery,
    response: { 200: _3Model.movieAccountStatesResponse200 },
    detail: {
      tags: [],
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status of an account.',
      operationId: 'movie-account-states',
    },
  })
  .get('/3/movie/:movie_id/alternative_titles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieAlternativeTitlesParams,
    query: _3Model.movieAlternativeTitlesQuery,
    response: { 200: _3Model.movieAlternativeTitlesResponse200 },
    detail: {
      tags: [],
      summary: 'Alternative Titles',
      description: 'Get the alternative titles for a movie.',
      operationId: 'movie-alternative-titles',
    },
  })
  .get('/3/movie/:movie_id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieChangesParams,
    query: _3Model.movieChangesQuery,
    response: { 200: _3Model.movieChangesResponse200 },
    detail: {
      tags: [],
      summary: 'Changes',
      description: 'Get the recent changes for a movie.',
      operationId: 'movie-changes',
    },
  })
  .get('/3/movie/:movie_id/credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieCreditsParams,
    query: _3Model.movieCreditsQuery,
    response: { 200: _3Model.movieCreditsResponse200 },
    detail: { tags: [], summary: 'Credits', operationId: 'movie-credits' },
  })
  .get('/3/movie/:movie_id/external_ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieExternalIdsParams,
    response: { 200: _3Model.movieExternalIdsResponse200 },
    detail: { tags: [], summary: 'External IDs', operationId: 'movie-external-ids' },
  })
  .get('/3/movie/:movie_id/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieImagesParams,
    query: _3Model.movieImagesQuery,
    response: { 200: _3Model.movieImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the images that belong to a movie.',
      operationId: 'movie-images',
    },
  })
  .get('/3/movie/:movie_id/keywords', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieKeywordsParams,
    response: { 200: _3Model.movieKeywordsResponse200 },
    detail: { tags: [], summary: 'Keywords', operationId: 'movie-keywords' },
  })
  .get('/3/movie/latest', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.movieLatestIdResponse200 },
    detail: {
      tags: [],
      summary: 'Latest',
      description: 'Get the newest movie ID.',
      operationId: 'movie-latest-id',
    },
  })
  .get('/3/movie/:movie_id/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieListsParams,
    query: _3Model.movieListsQuery,
    response: { 200: _3Model.movieListsResponse200 },
    detail: {
      tags: [],
      summary: 'Lists',
      description: 'Get the lists that a movie has been added to.',
      operationId: 'movie-lists',
    },
  })
  .get('/3/movie/:movie_id/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieRecommendationsParams,
    query: _3Model.movieRecommendationsQuery,
    response: { 200: _3Model.movieRecommendationsResponse200 },
    detail: { tags: [], summary: 'Recommendations', operationId: 'movie-recommendations' },
  })
  .get('/3/movie/:movie_id/release_dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieReleaseDatesParams,
    response: { 200: _3Model.movieReleaseDatesResponse200 },
    detail: {
      tags: [],
      summary: 'Release Dates',
      description: 'Get the release dates and certifications for a movie.',
      operationId: 'movie-release-dates',
    },
  })
  .get('/3/movie/:movie_id/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieReviewsParams,
    query: _3Model.movieReviewsQuery,
    response: { 200: _3Model.movieReviewsResponse200 },
    detail: {
      tags: [],
      summary: 'Reviews',
      description: 'Get the user reviews for a movie.',
      operationId: 'movie-reviews',
    },
  })
  .get('/3/movie/:movie_id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieSimilarParams,
    query: _3Model.movieSimilarQuery,
    response: { 200: _3Model.movieSimilarResponse200 },
    detail: {
      tags: [],
      summary: 'Similar',
      description: 'Get the similar movies based on genres and keywords.',
      operationId: 'movie-similar',
    },
  })
  .get('/3/movie/:movie_id/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieTranslationsParams,
    response: { 200: _3Model.movieTranslationsResponse200 },
    detail: {
      tags: [],
      summary: 'Translations',
      description: 'Get the translations for a movie.',
      operationId: 'movie-translations',
    },
  })
  .get('/3/movie/:movie_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieVideosParams,
    query: _3Model.movieVideosQuery,
    response: { 200: _3Model.movieVideosResponse200 },
    detail: { tags: [], summary: 'Videos', operationId: 'movie-videos' },
  })
  .get('/3/movie/:movie_id/watch/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieWatchProvidersParams,
    response: { 200: _3Model.movieWatchProvidersResponse200 },
    detail: {
      tags: [],
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a movie.',
      operationId: 'movie-watch-providers',
    },
  })
  .post('/3/movie/:movie_id/rating', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieAddRatingParams,
    query: _3Model.movieAddRatingQuery,
    headers: _3Model.movieAddRatingHeaders,
    body: _3Model.movieAddRatingBody,
    response: { 200: _3Model.movieAddRatingResponse200 },
    detail: {
      tags: [],
      summary: 'Add Rating',
      description: 'Rate a movie and save it to your rated list.',
      operationId: 'movie-add-rating',
    },
  })
  .delete('/3/movie/:movie_id/rating', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _3Model.movieDeleteRatingParams,
    query: _3Model.movieDeleteRatingQuery,
    headers: _3Model.movieDeleteRatingHeaders,
    response: { 200: _3Model.movieDeleteRatingResponse200 },
    detail: {
      tags: [],
      summary: 'Delete Rating',
      description: 'Delete a user rating.',
      operationId: 'movie-delete-rating',
    },
  })
  .get('/3/network/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.networkDetailsParams,
    response: { 200: _3Model.networkDetailsResponse200 },
    detail: { tags: [], summary: 'Details', operationId: 'network-details' },
  })
  .get('/3/network/:network_id/alternative_names', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.detailsCopyParams,
    response: { 200: _3Model.detailsCopyResponse200 },
    detail: {
      tags: [],
      summary: 'Alternative Names',
      description: 'Get the alternative names of a network.',
      operationId: 'details-copy',
    },
  })
  .get('/3/network/:network_id/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.alternativeNamesCopyParams,
    response: { 200: _3Model.alternativeNamesCopyResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the TV network logos by id.',
      operationId: 'alternative-names-copy',
    },
  })
  .get('/3/person/popular', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.personPopularListQuery,
    response: { 200: _3Model.personPopularListResponse200 },
    detail: {
      tags: [],
      summary: 'Popular',
      description: 'Get a list of people ordered by popularity.',
      operationId: 'person-popular-list',
    },
  })
  .get('/3/person/:person_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personDetailsParams,
    query: _3Model.personDetailsQuery,
    response: { 200: _3Model.personDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Query the top level details of a person.',
      operationId: 'person-details',
    },
  })
  .get('/3/person/:person_id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personChangesParams,
    query: _3Model.personChangesQuery,
    response: { 200: _3Model.personChangesResponse200 },
    detail: {
      tags: [],
      summary: 'Changes',
      description: 'Get the recent changes for a person.',
      operationId: 'person-changes',
    },
  })
  .get('/3/person/:person_id/combined_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personCombinedCreditsParams,
    query: _3Model.personCombinedCreditsQuery,
    response: { 200: _3Model.personCombinedCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'Combined Credits',
      description: 'Get the combined movie and TV credits that belong to a person.',
      operationId: 'person-combined-credits',
    },
  })
  .get('/3/person/:person_id/external_ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.personExternalIdsParams,
    response: { 200: _3Model.personExternalIdsResponse200 },
    detail: {
      tags: [],
      summary: 'External IDs',
      description: "Get the external ID's that belong to a person.",
      operationId: 'person-external-ids',
    },
  })
  .get('/3/person/:person_id/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.personImagesParams,
    response: { 200: _3Model.personImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the profile images that belong to a person.',
      operationId: 'person-images',
    },
  })
  .get('/3/person/latest', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.personLatestIdResponse200 },
    detail: {
      tags: [],
      summary: 'Latest',
      description:
        'Get the newest created person. This is a live response and will continuously change.',
      operationId: 'person-latest-id',
    },
  })
  .get('/3/person/:person_id/movie_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personMovieCreditsParams,
    query: _3Model.personMovieCreditsQuery,
    response: { 200: _3Model.personMovieCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'Movie Credits',
      description: 'Get the movie credits for a person.',
      operationId: 'person-movie-credits',
    },
  })
  .get('/3/person/:person_id/tv_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personTvCreditsParams,
    query: _3Model.personTvCreditsQuery,
    response: { 200: _3Model.personTvCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'TV Credits',
      description: 'Get the TV credits that belong to a person.',
      operationId: 'person-tv-credits',
    },
  })
  .get('/3/person/:person_id/tagged_images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.personTaggedImagesParams,
    query: _3Model.personTaggedImagesQuery,
    response: { 200: _3Model.personTaggedImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Tagged Images',
      description: 'Get the tagged images for a person.',
      operationId: 'person-tagged-images',
    },
  })
  .get('/3/person/:person_id/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.translationsParams,
    response: { 200: _3Model.translationsResponse200 },
    detail: {
      tags: [],
      summary: 'Translations',
      description: 'Get the translations that belong to a person.',
      operationId: 'translations',
    },
  })
  .get('/3/review/:review_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.reviewDetailsParams,
    response: { 200: _3Model.reviewDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Retrieve the details of a movie or TV show review.',
      operationId: 'review-details',
    },
  })
  .get('/3/search/collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchCollectionQuery,
    response: { 200: _3Model.searchCollectionResponse200 },
    detail: {
      tags: [],
      summary: 'Collection',
      description: 'Search for collections by their original, translated and alternative names.',
      operationId: 'search-collection',
    },
  })
  .get('/3/search/company', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchCompanyQuery,
    response: { 200: _3Model.searchCompanyResponse200 },
    detail: {
      tags: [],
      summary: 'Company',
      description: 'Search for companies by their original and alternative names.',
      operationId: 'search-company',
    },
  })
  .get('/3/search/keyword', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchKeywordQuery,
    response: { 200: _3Model.searchKeywordResponse200 },
    detail: {
      tags: [],
      summary: 'Keyword',
      description: 'Search for keywords by their name.',
      operationId: 'search-keyword',
    },
  })
  .get('/3/search/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchMovieQuery,
    response: { 200: _3Model.searchMovieResponse200 },
    detail: {
      tags: [],
      summary: 'Movie',
      description: 'Search for movies by their original, translated and alternative titles.',
      operationId: 'search-movie',
    },
  })
  .get('/3/search/multi', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchMultiQuery,
    response: { 200: _3Model.searchMultiResponse200 },
    detail: {
      tags: [],
      summary: 'Multi',
      description:
        'Use multi search when you want to search for movies, TV shows and people in a single request.',
      operationId: 'search-multi',
    },
  })
  .get('/3/search/person', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchPersonQuery,
    response: { 200: _3Model.searchPersonResponse200 },
    detail: {
      tags: [],
      summary: 'Person',
      description: 'Search for people by their name and also known as names.',
      operationId: 'search-person',
    },
  })
  .get('/3/search/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.searchTvQuery,
    response: { 200: _3Model.searchTvResponse200 },
    detail: {
      tags: [],
      summary: 'TV',
      description: 'Search for TV shows by their original, translated and also known as names.',
      operationId: 'search-tv',
    },
  })
  .get('/3/trending/all/:time_window', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.trendingAllParams,
    query: _3Model.trendingAllQuery,
    response: { 200: _3Model.trendingAllResponse200 },
    detail: {
      tags: [],
      summary: 'All',
      description: 'Get the trending movies, TV shows and people.',
      operationId: 'trending-all',
    },
  })
  .get('/3/trending/movie/:time_window', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.trendingMoviesParams,
    query: _3Model.trendingMoviesQuery,
    response: { 200: _3Model.trendingMoviesResponse200 },
    detail: {
      tags: [],
      summary: 'Movies',
      description: 'Get the trending movies on TMDB.',
      operationId: 'trending-movies',
    },
  })
  .get('/3/trending/person/:time_window', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.trendingPeopleParams,
    query: _3Model.trendingPeopleQuery,
    response: { 200: _3Model.trendingPeopleResponse200 },
    detail: {
      tags: [],
      summary: 'People',
      description: 'Get the trending people on TMDB.',
      operationId: 'trending-people',
    },
  })
  .get('/3/trending/tv/:time_window', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.trendingTvParams,
    query: _3Model.trendingTvQuery,
    response: { 200: _3Model.trendingTvResponse200 },
    detail: {
      tags: [],
      summary: 'TV',
      description: 'Get the trending TV shows on TMDB.',
      operationId: 'trending-tv',
    },
  })
  .get('/3/tv/airing_today', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.tvSeriesAiringTodayListQuery,
    response: { 200: _3Model.tvSeriesAiringTodayListResponse200 },
    detail: {
      tags: [],
      summary: 'Airing Today',
      description: 'Get a list of TV shows airing today.',
      operationId: 'tv-series-airing-today-list',
    },
  })
  .get('/3/tv/on_the_air', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.tvSeriesOnTheAirListQuery,
    response: { 200: _3Model.tvSeriesOnTheAirListResponse200 },
    detail: {
      tags: [],
      summary: 'On The Air',
      description: 'Get a list of TV shows that air in the next 7 days.',
      operationId: 'tv-series-on-the-air-list',
    },
  })
  .get('/3/tv/popular', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.tvSeriesPopularListQuery,
    response: { 200: _3Model.tvSeriesPopularListResponse200 },
    detail: {
      tags: [],
      summary: 'Popular',
      description: 'Get a list of TV shows ordered by popularity.',
      operationId: 'tv-series-popular-list',
    },
  })
  .get('/3/tv/top_rated', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.tvSeriesTopRatedListQuery,
    response: { 200: _3Model.tvSeriesTopRatedListResponse200 },
    detail: {
      tags: [],
      summary: 'Top Rated',
      description: 'Get a list of TV shows ordered by rating.',
      operationId: 'tv-series-top-rated-list',
    },
  })
  .get('/3/tv/:series_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesDetailsParams,
    query: _3Model.tvSeriesDetailsQuery,
    response: { 200: _3Model.tvSeriesDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get the details of a TV show.',
      operationId: 'tv-series-details',
    },
  })
  .get('/3/tv/:series_id/account_states', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesAccountStatesParams,
    query: _3Model.tvSeriesAccountStatesQuery,
    response: { 200: _3Model.tvSeriesAccountStatesResponse200 },
    detail: {
      tags: [],
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      operationId: 'tv-series-account-states',
    },
  })
  .get('/3/tv/:series_id/aggregate_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesAggregateCreditsParams,
    query: _3Model.tvSeriesAggregateCreditsQuery,
    response: { 200: _3Model.tvSeriesAggregateCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV show.',
      operationId: 'tv-series-aggregate-credits',
    },
  })
  .get('/3/tv/:series_id/alternative_titles', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesAlternativeTitlesParams,
    response: { 200: _3Model.tvSeriesAlternativeTitlesResponse200 },
    detail: {
      tags: [],
      summary: 'Alternative Titles',
      description: 'Get the alternative titles that have been added to a TV show.',
      operationId: 'tv-series-alternative-titles',
    },
  })
  .get('/3/tv/:series_id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesChangesParams,
    query: _3Model.tvSeriesChangesQuery,
    response: { 200: _3Model.tvSeriesChangesResponse200 },
    detail: {
      tags: [],
      summary: 'Changes',
      description: 'Get the recent changes for a TV show.',
      operationId: 'tv-series-changes',
    },
  })
  .get('/3/tv/:series_id/content_ratings', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesContentRatingsParams,
    response: { 200: _3Model.tvSeriesContentRatingsResponse200 },
    detail: {
      tags: [],
      summary: 'Content Ratings',
      description: 'Get the content ratings that have been added to a TV show.',
      operationId: 'tv-series-content-ratings',
    },
  })
  .get('/3/tv/:series_id/credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesCreditsParams,
    query: _3Model.tvSeriesCreditsQuery,
    response: { 200: _3Model.tvSeriesCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'Credits',
      description: 'Get the latest season credits of a TV show.',
      operationId: 'tv-series-credits',
    },
  })
  .get('/3/tv/:series_id/episode_groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesEpisodeGroupsParams,
    response: { 200: _3Model.tvSeriesEpisodeGroupsResponse200 },
    detail: {
      tags: [],
      summary: 'Episode Groups',
      description: 'Get the episode groups that have been added to a TV show.',
      operationId: 'tv-series-episode-groups',
    },
  })
  .get('/3/tv/:series_id/external_ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesExternalIdsParams,
    response: { 200: _3Model.tvSeriesExternalIdsResponse200 },
    detail: {
      tags: [],
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV show.',
      operationId: 'tv-series-external-ids',
    },
  })
  .get('/3/tv/:series_id/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesImagesParams,
    query: _3Model.tvSeriesImagesQuery,
    response: { 200: _3Model.tvSeriesImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the images that belong to a TV series.',
      operationId: 'tv-series-images',
    },
  })
  .get('/3/tv/:series_id/keywords', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesKeywordsParams,
    response: { 200: _3Model.tvSeriesKeywordsResponse200 },
    detail: {
      tags: [],
      summary: 'Keywords',
      description: 'Get a list of keywords that have been added to a TV show.',
      operationId: 'tv-series-keywords',
    },
  })
  .get('/3/tv/latest', () => { throw new Error('Not implemented') }, {
    response: { 200: _3Model.tvSeriesLatestIdResponse200 },
    detail: {
      tags: [],
      summary: 'Latest',
      description: 'Get the newest TV show ID.',
      operationId: 'tv-series-latest-id',
    },
  })
  .get('/3/tv/:series_id/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.listsCopyParams,
    query: _3Model.listsCopyQuery,
    response: { 200: _3Model.listsCopyResponse200 },
    detail: {
      tags: [],
      summary: 'Lists',
      description: 'Get the lists that a TV series has been added to.',
      operationId: 'lists-copy',
    },
  })
  .get('/3/tv/:series_id/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesRecommendationsParams,
    query: _3Model.tvSeriesRecommendationsQuery,
    response: { 200: _3Model.tvSeriesRecommendationsResponse200 },
    detail: { tags: [], summary: 'Recommendations', operationId: 'tv-series-recommendations' },
  })
  .get('/3/tv/:series_id/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesReviewsParams,
    query: _3Model.tvSeriesReviewsQuery,
    response: { 200: _3Model.tvSeriesReviewsResponse200 },
    detail: {
      tags: [],
      summary: 'Reviews',
      description: 'Get the reviews that have been added to a TV show.',
      operationId: 'tv-series-reviews',
    },
  })
  .get('/3/tv/:series_id/screened_theatrically', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesScreenedTheatricallyParams,
    response: { 200: _3Model.tvSeriesScreenedTheatricallyResponse200 },
    detail: {
      tags: [],
      summary: 'Screened Theatrically',
      description: 'Get the seasons and episodes that have screened theatrically.',
      operationId: 'tv-series-screened-theatrically',
    },
  })
  .get('/3/tv/:series_id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesSimilarParams,
    query: _3Model.tvSeriesSimilarQuery,
    response: { 200: _3Model.tvSeriesSimilarResponse200 },
    detail: {
      tags: [],
      summary: 'Similar',
      description: 'Get the similar TV shows.',
      operationId: 'tv-series-similar',
    },
  })
  .get('/3/tv/:series_id/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesTranslationsParams,
    response: { 200: _3Model.tvSeriesTranslationsResponse200 },
    detail: {
      tags: [],
      summary: 'Translations',
      description: 'Get the translations that have been added to a TV show.',
      operationId: 'tv-series-translations',
    },
  })
  .get('/3/tv/:series_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesVideosParams,
    query: _3Model.tvSeriesVideosQuery,
    response: { 200: _3Model.tvSeriesVideosResponse200 },
    detail: {
      tags: [],
      summary: 'Videos',
      description: 'Get the videos that belong to a TV show.',
      operationId: 'tv-series-videos',
    },
  })
  .get('/3/tv/:series_id/watch/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesWatchProvidersParams,
    response: { 200: _3Model.tvSeriesWatchProvidersResponse200 },
    detail: {
      tags: [],
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV show.',
      operationId: 'tv-series-watch-providers',
    },
  })
  .post('/3/tv/:series_id/rating', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesAddRatingParams,
    query: _3Model.tvSeriesAddRatingQuery,
    headers: _3Model.tvSeriesAddRatingHeaders,
    body: _3Model.tvSeriesAddRatingBody,
    response: { 200: _3Model.tvSeriesAddRatingResponse200 },
    detail: {
      tags: [],
      summary: 'Add Rating',
      description: 'Rate a TV show and save it to your rated list.',
      operationId: 'tv-series-add-rating',
    },
  })
  .delete('/3/tv/:series_id/rating', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeriesDeleteRatingParams,
    query: _3Model.tvSeriesDeleteRatingQuery,
    headers: _3Model.tvSeriesDeleteRatingHeaders,
    response: { 200: _3Model.tvSeriesDeleteRatingResponse200 },
    detail: { tags: [], summary: 'Delete Rating', operationId: 'tv-series-delete-rating' },
  })
  .get('/3/tv/:series_id/season/:season_number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonDetailsParams,
    query: _3Model.tvSeasonDetailsQuery,
    response: { 200: _3Model.tvSeasonDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Query the details of a TV season.',
      operationId: 'tv-season-details',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/account_states', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonAccountStatesParams,
    query: _3Model.tvSeasonAccountStatesQuery,
    response: { 200: _3Model.tvSeasonAccountStatesResponse200 },
    detail: {
      tags: [],
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      operationId: 'tv-season-account-states',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/aggregate_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonAggregateCreditsParams,
    query: _3Model.tvSeasonAggregateCreditsQuery,
    response: { 200: _3Model.tvSeasonAggregateCreditsResponse200 },
    detail: {
      tags: [],
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV season.',
      operationId: 'tv-season-aggregate-credits',
    },
  })
  .get('/3/tv/season/:season_id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonChangesByIdParams,
    query: _3Model.tvSeasonChangesByIdQuery,
    response: { 200: _3Model.tvSeasonChangesByIdResponse200 },
    detail: {
      tags: [],
      summary: 'Changes',
      description: 'Get the recent changes for a TV season.',
      operationId: 'tv-season-changes-by-id',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonCreditsParams,
    query: _3Model.tvSeasonCreditsQuery,
    response: { 200: _3Model.tvSeasonCreditsResponse200 },
    detail: { tags: [], summary: 'Credits', operationId: 'tv-season-credits' },
  })
  .get('/3/tv/:series_id/season/:season_number/external_ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonExternalIdsParams,
    response: { 200: _3Model.tvSeasonExternalIdsResponse200 },
    detail: {
      tags: [],
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV season.',
      operationId: 'tv-season-external-ids',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonImagesParams,
    query: _3Model.tvSeasonImagesQuery,
    response: { 200: _3Model.tvSeasonImagesResponse200 },
    detail: {
      tags: [],
      summary: 'Images',
      description: 'Get the images that belong to a TV season.',
      operationId: 'tv-season-images',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/translations', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonTranslationsParams,
    response: { 200: _3Model.tvSeasonTranslationsResponse200 },
    detail: {
      tags: [],
      summary: 'Translations',
      description: 'Get the translations for a TV season.',
      operationId: 'tv-season-translations',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonVideosParams,
    query: _3Model.tvSeasonVideosQuery,
    response: { 200: _3Model.tvSeasonVideosResponse200 },
    detail: {
      tags: [],
      summary: 'Videos',
      description: 'Get the videos that belong to a TV season.',
      operationId: 'tv-season-videos',
    },
  })
  .get('/3/tv/:series_id/season/:season_number/watch/providers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvSeasonWatchProvidersParams,
    query: _3Model.tvSeasonWatchProvidersQuery,
    response: { 200: _3Model.tvSeasonWatchProvidersResponse200 },
    detail: {
      tags: [],
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV season.',
      operationId: 'tv-season-watch-providers',
    },
  })
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeDetailsParams,
      query: _3Model.tvEpisodeDetailsQuery,
      response: { 200: _3Model.tvEpisodeDetailsResponse200 },
      detail: {
        tags: [],
        summary: 'Details',
        description: 'Query the details of a TV episode.',
        operationId: 'tv-episode-details',
      },
    },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/account_states',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeAccountStatesParams,
      query: _3Model.tvEpisodeAccountStatesQuery,
      response: { 200: _3Model.tvEpisodeAccountStatesResponse200 },
      detail: {
        tags: [],
        summary: 'Account States',
        description: 'Get the rating, watchlist and favourite status.',
        operationId: 'tv-episode-account-states',
      },
    },
  )
  .get('/3/tv/episode/:episode_id/changes', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvEpisodeChangesByIdParams,
    response: { 200: _3Model.tvEpisodeChangesByIdResponse200 },
    detail: {
      tags: [],
      summary: 'Changes',
      description: 'Get the recent changes for a TV episode.',
      operationId: 'tv-episode-changes-by-id',
    },
  })
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/credits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeCreditsParams,
      query: _3Model.tvEpisodeCreditsQuery,
      response: { 200: _3Model.tvEpisodeCreditsResponse200 },
      detail: { tags: [], summary: 'Credits', operationId: 'tv-episode-credits' },
    },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/external_ids',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeExternalIdsParams,
      response: { 200: _3Model.tvEpisodeExternalIdsResponse200 },
      detail: {
        tags: [],
        summary: 'External IDs',
        description: 'Get a list of external IDs that have been added to a TV episode.',
        operationId: 'tv-episode-external-ids',
      },
    },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/images',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeImagesParams,
      query: _3Model.tvEpisodeImagesQuery,
      response: { 200: _3Model.tvEpisodeImagesResponse200 },
      detail: {
        tags: [],
        summary: 'Images',
        description: 'Get the images that belong to a TV episode.',
        operationId: 'tv-episode-images',
      },
    },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/translations',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeTranslationsParams,
      response: { 200: _3Model.tvEpisodeTranslationsResponse200 },
      detail: {
        tags: [],
        summary: 'Translations',
        description: 'Get the translations that have been added to a TV episode.',
        operationId: 'tv-episode-translations',
      },
    },
  )
  .get(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/videos',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeVideosParams,
      query: _3Model.tvEpisodeVideosQuery,
      response: { 200: _3Model.tvEpisodeVideosResponse200 },
      detail: {
        tags: [],
        summary: 'Videos',
        description: 'Get the videos that belong to a TV episode.',
        operationId: 'tv-episode-videos',
      },
    },
  )
  .post(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeAddRatingParams,
      query: _3Model.tvEpisodeAddRatingQuery,
      headers: _3Model.tvEpisodeAddRatingHeaders,
      body: _3Model.tvEpisodeAddRatingBody,
      response: { 200: _3Model.tvEpisodeAddRatingResponse200 },
      detail: {
        tags: [],
        summary: 'Add Rating',
        description: 'Rate a TV episode and save it to your rated list.',
        operationId: 'tv-episode-add-rating',
      },
    },
  )
  .delete(
    '/3/tv/:series_id/season/:season_number/episode/:episode_number/rating',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _3Model.tvEpisodeDeleteRatingParams,
      query: _3Model.tvEpisodeDeleteRatingQuery,
      headers: _3Model.tvEpisodeDeleteRatingHeaders,
      response: { 200: _3Model.tvEpisodeDeleteRatingResponse200 },
      detail: {
        tags: [],
        summary: 'Delete Rating',
        description: 'Delete your rating on a TV episode.',
        operationId: 'tv-episode-delete-rating',
      },
    },
  )
  .get('/3/tv/episode_group/:tv_episode_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _3Model.tvEpisodeGroupDetailsParams,
    response: { 200: _3Model.tvEpisodeGroupDetailsResponse200 },
    detail: {
      tags: [],
      summary: 'Details',
      description: 'Get the details of a TV episode group.',
      operationId: 'tv-episode-group-details',
    },
  })
  .get('/3/watch/providers/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.watchProvidersAvailableRegionsQuery,
    response: { 200: _3Model.watchProvidersAvailableRegionsResponse200 },
    detail: {
      tags: [],
      summary: 'Available Regions',
      description: 'Get the list of the countries we have watch provider (OTT/streaming) data for.',
      operationId: 'watch-providers-available-regions',
    },
  })
  .get('/3/watch/providers/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.watchProvidersMovieListQuery,
    response: { 200: _3Model.watchProvidersMovieListResponse200 },
    detail: {
      tags: [],
      summary: 'Movie Providers',
      description: 'Get the list of streaming providers we have for movies.',
      operationId: 'watch-providers-movie-list',
    },
  })
  .get('/3/watch/providers/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: _3Model.watchProviderTvListQuery,
    response: { 200: _3Model.watchProviderTvListResponse200 },
    detail: {
      tags: [],
      summary: 'TV Providers',
      description: 'Get the list of streaming providers we have for TV shows.',
      operationId: 'watch-provider-tv-list',
    },
  })
