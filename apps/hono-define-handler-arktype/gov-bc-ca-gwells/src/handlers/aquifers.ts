import { Hono } from 'hono'
import {
  getAquifersIndexHandler,
  getAquifersNamesIndexHandler,
  getAquifersAquiferIdIndexHandler,
  getAquifersAquiferIdFilesHandler,
} from '../routes'

export const aquifersHandler = new Hono()
  .get(
    '/aquifers/',
    getAquifersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifers/names/',
    getAquifersNamesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifers/:aquifer_id/',
    getAquifersAquiferIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifers/:aquifer_id/files',
    getAquifersAquiferIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
