import { t, type UnwrapSchema } from 'elysia'

export const CalendarsModel = {
  getCalendarsAllDvdByStart_dateByDaysParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCalendarsAllDvdByStart_dateByDaysHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getCalendarsAllMoviesByStart_dateByDaysParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCalendarsAllMoviesByStart_dateByDaysHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getCalendarsAllShowsNewByStart_dateByDaysParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCalendarsAllShowsNewByStart_dateByDaysHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getCalendarsAllShowsPremieresByStart_dateByDaysParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCalendarsAllShowsPremieresByStart_dateByDaysHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  getCalendarsAllShowsByStart_dateByDaysParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCalendarsAllShowsByStart_dateByDaysHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetDVDReleasesParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetDVDReleasesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetMoviesParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetMoviesHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetNewShowsParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetNewShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetSeasonPremieresParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetSeasonPremieresHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowsParams: t.Object({
    start_date: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetShowsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type CalendarsModel = {
  [k in keyof typeof CalendarsModel]: UnwrapSchema<(typeof CalendarsModel)[k]>
}
