import { Hono } from 'hono'
import {
  getWellsIndexHandler,
  getWellsTagsIndexHandler,
  getWellsTagFilesHandler,
  getWellsWellTagNumberHandler,
} from '../routes'

export const wellsHandler = new Hono()
  .get(
    '/wells/',
    getWellsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wells/tags/',
    getWellsTagsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wells/:tag/files',
    getWellsTagFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wells/:well_tag_number',
    getWellsWellTagNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
