import { Hono } from 'hono'
import {
  getCalendarsAllDvdStartDateDaysHandler,
  getCalendarsAllMoviesStartDateDaysHandler,
  getCalendarsAllShowsNewStartDateDaysHandler,
  getCalendarsAllShowsPremieresStartDateDaysHandler,
  getCalendarsAllShowsStartDateDaysHandler,
  getCalendarsMyDvdStartDateDaysHandler,
  getCalendarsMyMoviesStartDateDaysHandler,
  getCalendarsMyShowsNewStartDateDaysHandler,
  getCalendarsMyShowsPremieresStartDateDaysHandler,
  getCalendarsMyShowsStartDateDaysHandler,
} from '../routes'

export const calendarsHandler = new Hono()
  .get(
    '/calendars/all/dvd/:start_date/:days',
    getCalendarsAllDvdStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/all/movies/:start_date/:days',
    getCalendarsAllMoviesStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/all/shows/new/:start_date/:days',
    getCalendarsAllShowsNewStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/all/shows/premieres/:start_date/:days',
    getCalendarsAllShowsPremieresStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/all/shows/:start_date/:days',
    getCalendarsAllShowsStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/my/dvd/:start_date/:days',
    getCalendarsMyDvdStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/my/movies/:start_date/:days',
    getCalendarsMyMoviesStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/my/shows/new/:start_date/:days',
    getCalendarsMyShowsNewStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/my/shows/premieres/:start_date/:days',
    getCalendarsMyShowsPremieresStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/my/shows/:start_date/:days',
    getCalendarsMyShowsStartDateDaysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
