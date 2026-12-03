import { Hono } from 'hono'
import {
  getAdclientsHandler,
  getAdclientsAdClientIdAdunitsHandler,
  getAdclientsAdClientIdAdunitsAdUnitIdHandler,
  getAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler,
  getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler,
  getAdclientsAdClientIdCustomchannelsHandler,
  getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler,
  getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler,
  getAdclientsAdClientIdUrlchannelsHandler,
} from '../routes'

export const adclientsHandler = new Hono()
  .get(
    '/adclients',
    getAdclientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/adunits',
    getAdclientsAdClientIdAdunitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/adunits/:adUnitId',
    getAdclientsAdClientIdAdunitsAdUnitIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/adunits/:adUnitId/adcode',
    getAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/adunits/:adUnitId/customchannels',
    getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/customchannels',
    getAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/customchannels/:customChannelId',
    getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adclients/:adClientId/customchannels/:customChannelId/adunits',
    getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/adclients/:adClientId/urlchannels',
    getAdclientsAdClientIdUrlchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
