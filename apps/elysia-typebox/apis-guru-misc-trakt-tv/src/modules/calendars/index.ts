import { Elysia, t } from 'elysia'
import { CalendarsModel } from './model'

export const calendars = new Elysia()
  .get('/calendars/all/dvd/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.getCalendarsAllDvdByStart_dateByDaysParams,
    headers: CalendarsModel.getCalendarsAllDvdByStart_dateByDaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get DVD releases',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
      operationId: 'getCalendarsAllDvdByStart_dateByDays',
    },
  })
  .get('/calendars/all/movies/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.getCalendarsAllMoviesByStart_dateByDaysParams,
    headers: CalendarsModel.getCalendarsAllMoviesByStart_dateByDaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get movies',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
      operationId: 'getCalendarsAllMoviesByStart_dateByDays',
    },
  })
  .get('/calendars/all/shows/new/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.getCalendarsAllShowsNewByStart_dateByDaysParams,
    headers: CalendarsModel.getCalendarsAllShowsNewByStart_dateByDaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get new shows',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
      operationId: 'getCalendarsAllShowsNewByStart_dateByDays',
    },
  })
  .get('/calendars/all/shows/premieres/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.getCalendarsAllShowsPremieresByStart_dateByDaysParams,
    headers: CalendarsModel.getCalendarsAllShowsPremieresByStart_dateByDaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get season premieres',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
      operationId: 'getCalendarsAllShowsPremieresByStart_dateByDays',
    },
  })
  .get('/calendars/all/shows/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.getCalendarsAllShowsByStart_dateByDaysParams,
    headers: CalendarsModel.getCalendarsAllShowsByStart_dateByDaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get shows',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
      operationId: 'getCalendarsAllShowsByStart_dateByDays',
    },
  })
  .get('/calendars/my/dvd/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.GetDVDReleasesParams,
    headers: CalendarsModel.GetDVDReleasesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get DVD releases',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
      operationId: 'Get DVD releases',
      security: [{ oauth2: [] }],
    },
  })
  .get('/calendars/my/movies/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.GetMoviesParams,
    headers: CalendarsModel.GetMoviesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get movies',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
      operationId: 'Get movies',
      security: [{ oauth2: [] }],
    },
  })
  .get('/calendars/my/shows/new/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.GetNewShowsParams,
    headers: CalendarsModel.GetNewShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get new shows',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
      operationId: 'Get new shows',
      security: [{ oauth2: [] }],
    },
  })
  .get('/calendars/my/shows/premieres/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.GetSeasonPremieresParams,
    headers: CalendarsModel.GetSeasonPremieresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get season premieres',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
      operationId: 'Get season premieres',
      security: [{ oauth2: [] }],
    },
  })
  .get('/calendars/my/shows/:start_date/:days', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.GetShowsParams,
    headers: CalendarsModel.GetShowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Get shows',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
      operationId: 'Get shows',
      security: [{ oauth2: [] }],
    },
  })
