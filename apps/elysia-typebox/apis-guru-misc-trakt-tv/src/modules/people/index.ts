import { Elysia, t } from 'elysia'
import { PeopleModel } from './model'

export const people = new Elysia()
  .get('/people/updates/id/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetRecentlyUpdatedPeopleTraktIDsParams,
    headers: PeopleModel.GetRecentlyUpdatedPeopleTraktIDsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get recently updated people Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all people Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated people Trakt IDs',
    },
  })
  .get('/people/updates/:start_date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetRecentlyUpdatedPeopleParams,
    headers: PeopleModel.GetRecentlyUpdatedPeopleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get recently updated people',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all people updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated people',
    },
  })
  .get('/people/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetASinglePersonParams,
    headers: PeopleModel.GetASinglePersonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get a single person',
      description:
        "#### &#10024; Extended Info\n\nReturns a single person's details.\n\n#### Gender\n\nIf available, the `gender` property will be set to `male`, `female`, or `non_binary`.\n\n#### Known For Department\n\nIf available, the `known_for_department` property will be set to `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, or `editing`. Many people have credits across departments, `known_for` allows you to select their default credits more accurately.",
      operationId: 'Get a single person',
    },
  })
  .get('/people/:id/lists/:type/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetListsContainingThisPersonParams,
    headers: PeopleModel.GetListsContainingThisPersonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get lists containing this person',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this person. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this person',
    },
  })
  .get('/people/:id/movies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetMovieCreditsParams,
    headers: PeopleModel.GetMovieCreditsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get movie credits',
      description:
        '#### &#10024; Extended Info\n\nReturns all movies where this person is in the `cast` or `crew`. Each `cast` object will have a `characters` array and a standard `movie` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `movie` object.',
      operationId: 'Get movie credits',
    },
  })
  .get('/people/:id/shows', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.GetShowCreditsParams,
    headers: PeopleModel.GetShowCreditsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get show credits',
      description:
        '#### &#10024; Extended Info\n\nReturns all shows where this person is in the `cast` or `crew`, including the `episode_count` for which they appear. Each `cast` object will have a `characters` array and a standard `show` object. If `series_regular` is `true`, this person is a series regular and not simply a guest star.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `show` object.',
      operationId: 'Get show credits',
    },
  })
