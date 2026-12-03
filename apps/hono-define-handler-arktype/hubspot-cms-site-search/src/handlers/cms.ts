import { Hono } from 'hono'
import {
  getCmsSiteSearch202609IndexedDataContentIdHandler,
  getCmsSiteSearch202609SearchHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/site-search/2026-09/indexed-data/:contentId',
    getCmsSiteSearch202609IndexedDataContentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/site-search/2026-09/search',
    getCmsSiteSearch202609SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
