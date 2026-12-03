import { Hono } from 'hono'
import {
  getWirelessWirelessLanGroupsIndexHandler,
  putWirelessWirelessLanGroupsIndexHandler,
  postWirelessWirelessLanGroupsIndexHandler,
  deleteWirelessWirelessLanGroupsIndexHandler,
  patchWirelessWirelessLanGroupsIndexHandler,
  getWirelessWirelessLanGroupsIdIndexHandler,
  putWirelessWirelessLanGroupsIdIndexHandler,
  deleteWirelessWirelessLanGroupsIdIndexHandler,
  patchWirelessWirelessLanGroupsIdIndexHandler,
  getWirelessWirelessLansIndexHandler,
  putWirelessWirelessLansIndexHandler,
  postWirelessWirelessLansIndexHandler,
  deleteWirelessWirelessLansIndexHandler,
  patchWirelessWirelessLansIndexHandler,
  getWirelessWirelessLansIdIndexHandler,
  putWirelessWirelessLansIdIndexHandler,
  deleteWirelessWirelessLansIdIndexHandler,
  patchWirelessWirelessLansIdIndexHandler,
  getWirelessWirelessLinksIndexHandler,
  putWirelessWirelessLinksIndexHandler,
  postWirelessWirelessLinksIndexHandler,
  deleteWirelessWirelessLinksIndexHandler,
  patchWirelessWirelessLinksIndexHandler,
  getWirelessWirelessLinksIdIndexHandler,
  putWirelessWirelessLinksIdIndexHandler,
  deleteWirelessWirelessLinksIdIndexHandler,
  patchWirelessWirelessLinksIdIndexHandler,
} from '../routes'

export const wirelessHandler = new Hono()
  .get(
    '/wireless/wireless-lan-groups/',
    getWirelessWirelessLanGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-lan-groups/',
    putWirelessWirelessLanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless/wireless-lan-groups/',
    postWirelessWirelessLanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-lan-groups/',
    deleteWirelessWirelessLanGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-lan-groups/',
    patchWirelessWirelessLanGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/wireless-lan-groups/:id/',
    getWirelessWirelessLanGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-lan-groups/:id/',
    putWirelessWirelessLanGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-lan-groups/:id/',
    deleteWirelessWirelessLanGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-lan-groups/:id/',
    patchWirelessWirelessLanGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/wireless-lans/',
    getWirelessWirelessLansIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-lans/',
    putWirelessWirelessLansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless/wireless-lans/',
    postWirelessWirelessLansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-lans/',
    deleteWirelessWirelessLansIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-lans/',
    patchWirelessWirelessLansIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/wireless-lans/:id/',
    getWirelessWirelessLansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-lans/:id/',
    putWirelessWirelessLansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-lans/:id/',
    deleteWirelessWirelessLansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-lans/:id/',
    patchWirelessWirelessLansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/wireless-links/',
    getWirelessWirelessLinksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-links/',
    putWirelessWirelessLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless/wireless-links/',
    postWirelessWirelessLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-links/',
    deleteWirelessWirelessLinksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-links/',
    patchWirelessWirelessLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/wireless-links/:id/',
    getWirelessWirelessLinksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless/wireless-links/:id/',
    putWirelessWirelessLinksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/wireless-links/:id/',
    deleteWirelessWirelessLinksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless/wireless-links/:id/',
    patchWirelessWirelessLinksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
