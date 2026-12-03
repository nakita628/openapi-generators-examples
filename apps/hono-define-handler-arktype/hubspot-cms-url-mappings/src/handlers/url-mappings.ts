import { Hono } from 'hono'
import {
  getUrlMappings202609UrlMappingsHandler,
  postUrlMappings202609UrlMappingsHandler,
  getUrlMappings202609UrlMappingsIdHandler,
  deleteUrlMappings202609UrlMappingsIdHandler,
} from '../routes'

export const urlMappingsHandler = new Hono()
  .get(
    '/url-mappings/2026-09/url-mappings',
    getUrlMappings202609UrlMappingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/url-mappings/2026-09/url-mappings',
    postUrlMappings202609UrlMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/url-mappings/2026-09/url-mappings/:id',
    getUrlMappings202609UrlMappingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/url-mappings/2026-09/url-mappings/:id',
    deleteUrlMappings202609UrlMappingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
