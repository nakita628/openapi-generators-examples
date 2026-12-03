import { Hono } from 'hono'
import {
  getAdclientsHandler,
  getAdclientsAdClientIdHandler,
  getAdclientsAdClientIdCustomchannelsHandler,
  putAdclientsAdClientIdCustomchannelsHandler,
  postAdclientsAdClientIdCustomchannelsHandler,
  patchAdclientsAdClientIdCustomchannelsHandler,
  getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler,
  deleteAdclientsAdClientIdCustomchannelsCustomChannelIdHandler,
  getAdclientsAdClientIdUrlchannelsHandler,
  postAdclientsAdClientIdUrlchannelsHandler,
  deleteAdclientsAdClientIdUrlchannelsUrlChannelIdHandler,
} from '../routes'

export const adclientsHandler = new Hono()
  .get(
    '/adclients',
    getAdclientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId',
    getAdclientsAdClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/customchannels',
    getAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/adclients/:adClientId/customchannels',
    putAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adclients/:adClientId/customchannels',
    postAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/adclients/:adClientId/customchannels',
    patchAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/customchannels/:customChannelId',
    getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/adclients/:adClientId/customchannels/:customChannelId',
    deleteAdclientsAdClientIdCustomchannelsCustomChannelIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/adclients/:adClientId/urlchannels',
    getAdclientsAdClientIdUrlchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adclients/:adClientId/urlchannels',
    postAdclientsAdClientIdUrlchannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/adclients/:adClientId/urlchannels/:urlChannelId',
    deleteAdclientsAdClientIdUrlchannelsUrlChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
