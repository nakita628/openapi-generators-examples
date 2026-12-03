import { Hono } from 'hono'
import {
  getDrillersIndexHandler,
  getDrillersNamesIndexHandler,
  getDrillersPersonGuidFilesIndexHandler,
} from '../routes'

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    getDrillersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/drillers/names/',
    getDrillersNamesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/drillers/:person_guid/files/',
    getDrillersPersonGuidFilesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
