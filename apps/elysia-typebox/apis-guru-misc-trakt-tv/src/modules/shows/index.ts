import { Elysia, t } from 'elysia'
import { ShowsModel } from './model'

export const shows = new Elysia()
  .get('/shows/anticipated', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ShowsModel.GetTheMostAnticipatedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get the most anticipated shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated shows based on the number of lists a show appears on.',
      operationId: 'Get the most anticipated shows',
    },
  })
  .get('/shows/collected/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetTheMostCollectedShowsParams,
    headers: ShowsModel.GetTheMostCollectedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get the most collected shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most collected shows',
    },
  })
  .get('/shows/played/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetTheMostPlayedShowsParams,
    headers: ShowsModel.GetTheMostPlayedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get the most played shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple episodes multiple times) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most played shows',
    },
  })
  .get('/shows/popular', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ShowsModel.GetPopularShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get popular shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular shows. Popularity is calculated using the rating percentage and the number of ratings.',
      operationId: 'Get popular shows',
    },
  })
  .get('/shows/recommended/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetTheMostRecommendedShowsParams,
    headers: ShowsModel.GetTheMostRecommendedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get the most recommended shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most recommended shows',
    },
  })
  .get('/shows/trending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ShowsModel.GetTrendingShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get trending shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all shows being watched right now. Shows with the most users are returned first.',
      operationId: 'Get trending shows',
    },
  })
  .get('/shows/updates/id/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetRecentlyUpdatedShowTraktIDsParams,
    headers: ShowsModel.GetRecentlyUpdatedShowTraktIDsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get recently updated show Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all show Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated show Trakt IDs',
    },
  })
  .get('/shows/updates/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetRecentlyUpdatedShowsParams,
    headers: ShowsModel.GetRecentlyUpdatedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get recently updated shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all shows updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated shows',
    },
  })
  .get('/shows/watched/:period', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetTheMostWatchedShowsParams,
    headers: ShowsModel.GetTheMostWatchedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get the most watched shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most watched shows',
    },
  })
  .get('/shows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetASingleShowParams,
    headers: ShowsModel.GetASingleShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get a single show',
      description:
        "#### &#10024; Extended Info\n\nReturns a single shows's details. If you request extended info, the `airs` object is relative to the show's country. You can use the `day`, `time`, and `timezone` to construct your own date then convert it to whatever timezone your user is in.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `returning series` (airing right now),  `continuing` (airing right now), `in production` (airing soon), `planned` (in development), `upcoming` (in development),  `pilot`, `canceled`, or `ended`.",
      operationId: 'Get a single show',
    },
  })
  .get('/shows/:id/aliases', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllShowAliasesParams,
    headers: ShowsModel.GetAllShowAliasesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get all show aliases',
      description:
        'Returns all title aliases for a show.  Includes country where name is different.',
      operationId: 'Get all show aliases',
    },
  })
  .get('/shows/:id/certifications', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllShowCertificationsParams,
    headers: ShowsModel.GetAllShowCertificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get all show certifications',
      description: 'Returns all content certifications for a show, including the country.',
      operationId: 'Get all show certifications',
    },
  })
  .get('/shows/:id/comments/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllShowCommentsParams,
    headers: ShowsModel.GetAllShowCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get all show comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a show. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
      operationId: 'Get all show comments',
    },
  })
  .get('/shows/:id/last_episode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetLastEpisodeParams,
    headers: ShowsModel.GetLastEpisodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get last episode',
      description:
        '#### &#10024; Extended Info\n\nReturns the most recently aired episode. If no episode is found, a `204` HTTP status code will be returned.',
      operationId: 'Get last episode',
    },
  })
  .get('/shows/:id/lists/:type/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetListsContainingThisShowParams,
    headers: ShowsModel.GetListsContainingThisShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get lists containing this show',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this show. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this show',
    },
  })
  .get('/shows/:id/next_episode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetNextEpisodeParams,
    headers: ShowsModel.GetNextEpisodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get next episode',
      description:
        '#### &#10024; Extended Info\n\nReturns the next scheduled to air episode. If no episode is found, a `204` HTTP status code will be returned.',
      operationId: 'Get next episode',
    },
  })
  .get('/shows/:id/people', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllPeopleForAShowParams,
    headers: ShowsModel.GetAllPeopleForAShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get all people for a show',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a show, including the `episode_count` for which they appears. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the show.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for a show',
    },
  })
  .get('/shows/:id/progress/collection', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetShowCollectionProgressParams,
    query: ShowsModel.GetShowCollectionProgressQuery,
    headers: ShowsModel.GetShowCollectionProgressHeaders,
    body: ShowsModel.GetShowCollectionProgressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get show collection progress',
      description:
        "#### &#128274; OAuth Required\n\nReturns collection progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should collect, if there are no upcoming episodes it will be set to `null`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has collected, even if they've collected older episodes more recently. To use their last collected episode for these calculations, set the `last_activity` flag to `collected`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
      operationId: 'Get show collection progress',
      security: [{ oauth2: [] }],
    },
  })
  .get('/shows/:id/progress/watched', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetShowWatchedProgressParams,
    query: ShowsModel.GetShowWatchedProgressQuery,
    headers: ShowsModel.GetShowWatchedProgressHeaders,
    body: ShowsModel.GetShowWatchedProgressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get show watched progress',
      description:
        "#### &#128274; OAuth Required\n\nReturns watched progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should watch, if there are no upcoming episodes it will be set to `null`. If not `null`, the `reset_at` date is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has watched, even if they've watched older episodes more recently. To use their last watched episode for these calculations, set the `last_activity` flag to `watched`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
      operationId: 'Get show watched progress',
      security: [{ oauth2: [] }],
    },
  })
  .post('/shows/:id/progress/watched/reset', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.ResetShowProgressParams,
    headers: ShowsModel.ResetShowProgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Reset show progress',
      description:
        "#### &#128274; OAuth Required 🔥 VIP Only\n\nReset a show's progress when the user started re-watching the show. You can optionally specify the `reset_at` date to have it calculate progress from that specific date onwards.",
      operationId: 'Reset show progress',
      security: [{ oauth2: [] }],
    },
  })
  .delete('/shows/:id/progress/watched/reset', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.UndoResetShowProgressParams,
    headers: ShowsModel.UndoResetShowProgressHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Undo reset show progress',
      description:
        '#### &#128274; OAuth Required 🔥 VIP Only\n\nUndo the reset and have watched progress use all watched history for the show.',
      operationId: 'Undo reset show progress',
      security: [{ oauth2: [] }],
    },
  })
  .get('/shows/:id/ratings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetShowRatingsParams,
    headers: ShowsModel.GetShowRatingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get show ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a show.',
      operationId: 'Get show ratings',
    },
  })
  .get('/shows/:id/related', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetRelatedShowsParams,
    headers: ShowsModel.GetRelatedShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get related shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar shows.',
      operationId: 'Get related shows',
    },
  })
  .get('/shows/:id/seasons', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllSeasonsForAShowParams,
    headers: ShowsModel.GetAllSeasonsForAShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get all seasons for a show',
      description:
        '#### &#10024; Extended Info\n\nReturns all seasons for a show including the number of episodes in each season.\n\n#### Episodes\n\nIf you add `?extended=episodes` to the URL, it will return all episodes for all seasons.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all seasons for a show',
    },
  })
  .get('/shows/:id/seasons/:season', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetSingleSeasonForAShowParams,
    query: ShowsModel.GetSingleSeasonForAShowQuery,
    headers: ShowsModel.GetSingleSeasonForAShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get single season for a show',
      description:
        "#### &#10024; Extended Info\n\nReturns all episodes for a specific season of a show.\n\n#### Translations\n\nIf you'd like to included translated episode titles and overviews in the response, include the `translations` parameter in the URL. Include all languages by setting the parameter to `all` or use a specific 2 digit country language code to further limit it.\n\n**Note:** This returns a lot of data, so please only use this parameter if you actually need it!",
      operationId: 'Get single season for a show',
    },
  })
  .get('/shows/:id/seasons/:season/comments/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllSeasonCommentsParams,
    headers: ShowsModel.GetAllSeasonCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get all season comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a season. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
      operationId: 'Get all season comments',
    },
  })
  .get('/shows/:id/seasons/:season/episodes/:episode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetASingleEpisodeForAShowParams,
    headers: ShowsModel.GetASingleEpisodeForAShowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get a single episode for a show',
      description:
        "#### &#10024; Extended Info\n\nReturns a single episode's details. All date and times are in UTC and were calculated using the episode's `air_date` and show's `country` and `air_time`.\n\n**Note:** If the `first_aired` is unknown, it will be set to `null`.",
      operationId: 'Get a single episode for a show',
    },
  })
  .get('/shows/:id/seasons/:season/episodes/:episode/comments/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllEpisodeCommentsParams,
    headers: ShowsModel.GetAllEpisodeCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get all episode comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for an episode. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
      operationId: 'Get all episode comments',
    },
  })
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/lists/:type/:sort',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ShowsModel.GetListsContainingThisEpisodeParams,
      headers: ShowsModel.GetListsContainingThisEpisodeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Episodes'],
        summary: 'Get lists containing this episode',
        description:
          '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this episode. By default, `personal` lists are returned sorted by the most `popular`.',
        operationId: 'Get lists containing this episode',
      },
    },
  )
  .get('/shows/:id/seasons/:season/episodes/:episode/people', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllPeopleForAnEpisodeParams,
    headers: ShowsModel.GetAllPeopleForAnEpisodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get all people for an episode',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for an episode. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in the episode.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for an episode',
    },
  })
  .get('/shows/:id/seasons/:season/episodes/:episode/ratings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetEpisodeRatingsParams,
    headers: ShowsModel.GetEpisodeRatingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get episode ratings',
      description: 'Returns rating (between 0 and 10) and distribution for an episode.',
      operationId: 'Get episode ratings',
    },
  })
  .get('/shows/:id/seasons/:season/episodes/:episode/stats', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetEpisodeStatsParams,
    headers: ShowsModel.GetEpisodeStatsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get episode stats',
      description: 'Returns lots of episode stats.',
      operationId: 'Get episode stats',
    },
  })
  .get(
    '/shows/:id/seasons/:season/episodes/:episode/translations/:language',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ShowsModel.GetAllEpisodeTranslationsParams,
      headers: ShowsModel.GetAllEpisodeTranslationsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Episodes'],
        summary: 'Get all episode translations',
        description:
          'Returns all translations for an episode, including language and translated values for title and overview.',
        operationId: 'Get all episode translations',
      },
    },
  )
  .get('/shows/:id/seasons/:season/episodes/:episode/watching', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.getShowsByIdSeasonsBySeasonEpisodesByEpisodeWatchingParams,
    headers: ShowsModel.getShowsByIdSeasonsBySeasonEpisodesByEpisodeWatchingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Episodes'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this episode right now.',
      operationId: 'getShowsByIdSeasonsBySeasonEpisodesByEpisodeWatching',
    },
  })
  .get('/shows/:id/seasons/:season/lists/:type/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetListsContainingThisSeasonParams,
    headers: ShowsModel.GetListsContainingThisSeasonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get lists containing this season',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this season. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this season',
    },
  })
  .get('/shows/:id/seasons/:season/people', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllPeopleForASeasonParams,
    headers: ShowsModel.GetAllPeopleForASeasonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get all people for a season',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a season, including the `episode_count` for which they appear. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions).. Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the season.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for a season',
    },
  })
  .get('/shows/:id/seasons/:season/ratings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetSeasonRatingsParams,
    headers: ShowsModel.GetSeasonRatingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get season ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a season.',
      operationId: 'Get season ratings',
    },
  })
  .get('/shows/:id/seasons/:season/stats', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetSeasonStatsParams,
    headers: ShowsModel.GetSeasonStatsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get season stats',
      description: 'Returns lots of season stats.',
      operationId: 'Get season stats',
    },
  })
  .get('/shows/:id/seasons/:season/translations/:language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllSeasonTranslationsParams,
    headers: ShowsModel.GetAllSeasonTranslationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get all season translations',
      description:
        'Returns all translations for an season, including language and translated values for title and overview.',
      operationId: 'Get all season translations',
    },
  })
  .get('/shows/:id/seasons/:season/watching', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.getShowsByIdSeasonsBySeasonWatchingParams,
    headers: ShowsModel.getShowsByIdSeasonsBySeasonWatchingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Seasons'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this season right now.',
      operationId: 'getShowsByIdSeasonsBySeasonWatching',
    },
  })
  .get('/shows/:id/stats', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetShowStatsParams,
    headers: ShowsModel.GetShowStatsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get show stats',
      description: 'Returns lots of show stats.',
      operationId: 'Get show stats',
    },
  })
  .get('/shows/:id/studios', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetShowStudiosParams,
    headers: ShowsModel.GetShowStudiosHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get show studios',
      description: 'Returns all studios for a show.',
      operationId: 'Get show studios',
    },
  })
  .get('/shows/:id/translations/:language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetAllShowTranslationsParams,
    headers: ShowsModel.GetAllShowTranslationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get all show translations',
      description:
        'Returns all translations for a show, including language and translated values for title and overview.',
      operationId: 'Get all show translations',
    },
  })
  .get('/shows/:id/watching', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.getShowsByIdWatchingParams,
    headers: ShowsModel.getShowsByIdWatchingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shows'],
      summary: 'Get users watching right now',
      description: '#### &#10024; Extended Info\n\nReturns all users watching this show right now.',
      operationId: 'getShowsByIdWatching',
    },
  })
