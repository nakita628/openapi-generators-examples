import { Hono } from 'hono'
import {
  getApiV1BannersIdHandler,
  getApiV1BannersHandler,
  postApiV1BannersDismissHandler,
  getApiV1PushGetHandler,
  postApiV1PushTokenHandler,
  deleteApiV1PushTokenHandler,
  getApiV1PushInfoHandler,
  postApiV1PushTestHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    getApiV1BannersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/banners',
    getApiV1BannersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/banners.dismiss',
    postApiV1BannersDismissHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/push.get',
    getApiV1PushGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/push.token',
    postApiV1PushTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/push.token',
    deleteApiV1PushTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/push.info',
    getApiV1PushInfoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/push.test',
    postApiV1PushTestHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
