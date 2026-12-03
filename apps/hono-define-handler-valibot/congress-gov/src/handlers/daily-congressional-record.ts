import { Hono } from 'hono'
import {
  getDailyCongressionalRecordHandler,
  getDailyCongressionalRecordVolumeNumberHandler,
  getDailyCongressionalRecordVolumeNumberIssueNumberHandler,
  getDailyCongressionalRecordVolumeNumberIssueNumberArticlesHandler,
} from '../routes'

export const dailyCongressionalRecordHandler = new Hono()
  .get(
    '/daily-congressional-record',
    getDailyCongressionalRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/daily-congressional-record/:volumeNumber',
    getDailyCongressionalRecordVolumeNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber',
    getDailyCongressionalRecordVolumeNumberIssueNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/daily-congressional-record/:volumeNumber/:issueNumber/articles',
    getDailyCongressionalRecordVolumeNumberIssueNumberArticlesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
