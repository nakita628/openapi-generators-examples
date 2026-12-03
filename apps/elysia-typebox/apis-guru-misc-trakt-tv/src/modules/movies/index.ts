import { Elysia, t } from 'elysia'
import { MoviesModel } from './model'

export const movies = new Elysia()
  .get('/movies/anticipated', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MoviesModel.GetTheMostAnticipatedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the most anticipated movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated movies based on the number of lists a movie appears on.',
      operationId: 'Get the most anticipated movies',
    },
  })
  .get('/movies/boxoffice', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MoviesModel.GetTheWeekendBoxOfficeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the weekend box office',
      description:
        '#### &#10024; Extended Info\n\nReturns the top 10 grossing movies in the U.S. box office last weekend. Updated every Monday morning.',
      operationId: 'Get the weekend box office',
    },
  })
  .get('/movies/collected/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetTheMostCollectedMoviesParams,
    headers: MoviesModel.GetTheMostCollectedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the most Collected movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most Collected movies',
    },
  })
  .get('/movies/played/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetTheMostPlayedMoviesParams,
    headers: MoviesModel.GetTheMostPlayedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the most played movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple times) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most played movies',
    },
  })
  .get('/movies/popular', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MoviesModel.GetPopularMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get popular movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular movies. Popularity is calculated using the rating percentage and the number of ratings.',
      operationId: 'Get popular movies',
    },
  })
  .get('/movies/recommended/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetTheMostRecommendedMoviesParams,
    headers: MoviesModel.GetTheMostRecommendedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the most recommended movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most recommended movies',
    },
  })
  .get('/movies/trending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MoviesModel.GetTrendingMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get trending movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all movies being watched right now. Movies with the most users are returned first.',
      operationId: 'Get trending movies',
    },
  })
  .get('/movies/updates/id/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetRecentlyUpdatedMovieTraktIDsParams,
    headers: MoviesModel.GetRecentlyUpdatedMovieTraktIDsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get recently updated movie Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all movie Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated movie Trakt IDs',
    },
  })
  .get('/movies/updates/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetRecentlyUpdatedMoviesParams,
    headers: MoviesModel.GetRecentlyUpdatedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get recently updated movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all movies updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated movies',
    },
  })
  .get('/movies/watched/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetTheMostWatchedMoviesParams,
    headers: MoviesModel.GetTheMostWatchedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get the most watched movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most watched movies',
    },
  })
  .get('/movies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAMovieParams,
    headers: MoviesModel.GetAMovieHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get a movie',
      description:
        "#### &#10024; Extended Info\n\nReturns a single movie's details.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `released`, `in production`, `post production`, `planned`, `rumored`, or `canceled`.",
      operationId: 'Get a movie',
    },
  })
  .get('/movies/:id/aliases', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAllMovieAliasesParams,
    headers: MoviesModel.GetAllMovieAliasesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get all movie aliases',
      description:
        'Returns all title aliases for a movie.  Includes country where name is different.',
      operationId: 'Get all movie aliases',
    },
  })
  .get('/movies/:id/comments/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAllMovieCommentsParams,
    headers: MoviesModel.GetAllMovieCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get all movie comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a movie. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
      operationId: 'Get all movie comments',
    },
  })
  .get('/movies/:id/lists/:type/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetListsContainingThisMovieParams,
    headers: MoviesModel.GetListsContainingThisMovieHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get lists containing this movie',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this movie. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this movie',
    },
  })
  .get('/movies/:id/people', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAllPeopleForAMovieParams,
    headers: MoviesModel.GetAllPeopleForAMovieHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get all people for a movie',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a movie. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.',
      operationId: 'Get all people for a movie',
    },
  })
  .get('/movies/:id/ratings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetMovieRatingsParams,
    headers: MoviesModel.GetMovieRatingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get movie ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a movie.',
      operationId: 'Get movie ratings',
    },
  })
  .get('/movies/:id/related', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetRelatedMoviesParams,
    headers: MoviesModel.GetRelatedMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get related movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar movies.',
      operationId: 'Get related movies',
    },
  })
  .get('/movies/:id/releases/:country', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAllMovieReleasesParams,
    headers: MoviesModel.GetAllMovieReleasesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get all movie releases',
      description:
        'Returns all releases for a movie including country, certification, release date, release type, and note. The release type can be set to `unknown`, `premiere`, `limited`, `theatrical`, `digital`, `physical`, or `tv`. The `note` might have optional info such as the film festival name for a `premiere` release or Blu-ray specs for a `physical` release. We pull this info from [TMDB](https://developers.themoviedb.org/3/movies/get-movie-release-dates).',
      operationId: 'Get all movie releases',
    },
  })
  .get('/movies/:id/stats', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetMovieStatsParams,
    headers: MoviesModel.GetMovieStatsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get movie stats',
      description: 'Returns lots of movie stats.',
      operationId: 'Get movie stats',
    },
  })
  .get('/movies/:id/studios', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetMovieStudiosParams,
    headers: MoviesModel.GetMovieStudiosHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get movie studios',
      description: 'Returns all studios for a movie.',
      operationId: 'Get movie studios',
    },
  })
  .get('/movies/:id/translations/:language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetAllMovieTranslationsParams,
    headers: MoviesModel.GetAllMovieTranslationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get all movie translations',
      description:
        'Returns all translations for a movie, including language and translated values for title, tagline and overview.',
      operationId: 'Get all movie translations',
    },
  })
  .get('/movies/:id/watching', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MoviesModel.GetUsersWatchingRightNowParams,
    headers: MoviesModel.GetUsersWatchingRightNowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Movies'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this movie right now.',
      operationId: 'Get users watching right now',
    },
  })
