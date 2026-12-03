import { Hono } from 'hono'
import {
  getPresetsHandler,
  postPresetsHandler,
  deletePresetsHandler,
  patchPresetsHandler,
  getPresetsIdHandler,
  deletePresetsIdHandler,
  patchPresetsIdHandler,
} from '../routes'

export const presetsHandler = new Hono()
  .get(
    '/presets',
    getPresetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/presets',
    postPresetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/presets',
    deletePresetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/presets',
    patchPresetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presets/:id',
    getPresetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/presets/:id',
    deletePresetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/presets/:id',
    patchPresetsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
