import { Hono } from 'hono'
import {
  putAddonHandler,
  deleteAddonHandler,
  getAddonLinkersHandler,
  getAddonLinkersLinkerKeyHandler,
  getAddonLinkersLinkerKeyValuesHandler,
  putAddonLinkersLinkerKeyValuesHandler,
  postAddonLinkersLinkerKeyValuesHandler,
  deleteAddonLinkersLinkerKeyValuesHandler,
  getAddonLinkersLinkerKeyValuesValueIdHandler,
  deleteAddonLinkersLinkerKeyValuesValueIdHandler,
} from '../routes'

export const addonHandler = new Hono()
  .put(
    '/addon',
    putAddonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addon',
    deleteAddonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addon/linkers',
    getAddonLinkersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addon/linkers/:linker_key',
    getAddonLinkersLinkerKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addon/linkers/:linker_key/values',
    getAddonLinkersLinkerKeyValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/addon/linkers/:linker_key/values',
    putAddonLinkersLinkerKeyValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addon/linkers/:linker_key/values',
    postAddonLinkersLinkerKeyValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addon/linkers/:linker_key/values',
    deleteAddonLinkersLinkerKeyValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addon/linkers/:linker_key/values/:value_id',
    getAddonLinkersLinkerKeyValuesValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addon/linkers/:linker_key/values/:value_id',
    deleteAddonLinkersLinkerKeyValuesValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
