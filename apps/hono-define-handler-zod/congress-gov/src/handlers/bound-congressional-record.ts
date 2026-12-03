import { Hono } from 'hono'
import {
  getBoundCongressionalRecordHandler,
  getBoundCongressionalRecordYearHandler,
  getBoundCongressionalRecordYearMonthHandler,
  getBoundCongressionalRecordYearMonthDayHandler,
} from '../routes'

export const boundCongressionalRecordHandler = new Hono()
  .get(
    '/bound-congressional-record',
    getBoundCongressionalRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bound-congressional-record/:year',
    getBoundCongressionalRecordYearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bound-congressional-record/:year/:month',
    getBoundCongressionalRecordYearMonthHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bound-congressional-record/:year/:month/:day',
    getBoundCongressionalRecordYearMonthDayHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
