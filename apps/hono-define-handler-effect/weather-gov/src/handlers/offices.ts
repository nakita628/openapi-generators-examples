import { Hono } from 'hono'
import {
  getOfficesOfficeIdHandler,
  getOfficesOfficeIdBriefingHandler,
  getOfficesOfficeIdBriefingDownloadLatestHandler,
  getOfficesOfficeIdBriefingDownloadBriefingIdHandler,
  getOfficesOfficeIdHeadlinesHeadlineIdHandler,
  getOfficesOfficeIdHeadlinesHandler,
  getOfficesOfficeIdWeatherstoriesHandler,
  getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler,
} from '../routes'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    getOfficesOfficeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/briefing',
    getOfficesOfficeIdBriefingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    getOfficesOfficeIdBriefingDownloadLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    getOfficesOfficeIdBriefingDownloadBriefingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    getOfficesOfficeIdHeadlinesHeadlineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/headlines',
    getOfficesOfficeIdHeadlinesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/weatherstories',
    getOfficesOfficeIdWeatherstoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    getOfficesOfficeIdWeatherstoriesDownloadImageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
