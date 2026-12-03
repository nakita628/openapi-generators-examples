import { Hono } from 'hono'
import {
  getScrapersHandler,
  postScrapersHandler,
  getScrapersScraperTargetIDHandler,
  deleteScrapersScraperTargetIDHandler,
  patchScrapersScraperTargetIDHandler,
  getScrapersScraperTargetIDLabelsHandler,
  postScrapersScraperTargetIDLabelsHandler,
  deleteScrapersScraperTargetIDLabelsLabelIDHandler,
  getScrapersScraperTargetIDMembersHandler,
  postScrapersScraperTargetIDMembersHandler,
  deleteScrapersScraperTargetIDMembersUserIDHandler,
  getScrapersScraperTargetIDOwnersHandler,
  postScrapersScraperTargetIDOwnersHandler,
  deleteScrapersScraperTargetIDOwnersUserIDHandler,
} from '../routes'

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    getScrapersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrapers',
    postScrapersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrapers/:scraperTargetID',
    getScrapersScraperTargetIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scrapers/:scraperTargetID',
    deleteScrapersScraperTargetIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/scrapers/:scraperTargetID',
    patchScrapersScraperTargetIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    getScrapersScraperTargetIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    postScrapersScraperTargetIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    deleteScrapersScraperTargetIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    getScrapersScraperTargetIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    postScrapersScraperTargetIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    deleteScrapersScraperTargetIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    getScrapersScraperTargetIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    postScrapersScraperTargetIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    deleteScrapersScraperTargetIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
