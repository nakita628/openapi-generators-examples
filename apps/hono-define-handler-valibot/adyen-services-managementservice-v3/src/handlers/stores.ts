import { Hono } from 'hono'
import {
  getStoresHandler,
  postStoresHandler,
  getStoresStoreIdHandler,
  patchStoresStoreIdHandler,
  getStoresStoreIdTerminalLogosHandler,
  patchStoresStoreIdTerminalLogosHandler,
  getStoresStoreIdTerminalSettingsHandler,
  patchStoresStoreIdTerminalSettingsHandler,
  postStoresStoreIdTerminalThemesUnapplyHandler,
  postStoresStoreIdTerminalThemesIdApplyHandler,
} from '../routes'

export const storesHandler = new Hono()
  .get(
    '/stores',
    getStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stores',
    postStoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stores/:storeId',
    getStoresStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stores/:storeId',
    patchStoresStoreIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stores/:storeId/terminalLogos',
    getStoresStoreIdTerminalLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    patchStoresStoreIdTerminalLogosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stores/:storeId/terminalSettings',
    getStoresStoreIdTerminalSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    patchStoresStoreIdTerminalSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    postStoresStoreIdTerminalThemesUnapplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    postStoresStoreIdTerminalThemesIdApplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
