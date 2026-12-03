import { Hono } from 'hono'
import {
  getMosaikBabelfeeIndexHandler,
  getMosaikBabelfeeNewofferHandler,
  postMosaikBabelfeeNewofferDoitHandler,
  postMosaikBabelfeeNewofferNewInputHandler,
  getMosaikBabelfeeNotificationcheckHandler,
  getMosaikBoxconsolidationIndexHandler,
  getMosaikBoxconsolidationConsolidateP2pkaddressHandler,
  getMosaikTokenburnHandler,
  getMosaikTokenburnGetUuidHandler,
  postMosaikTokenburnPrepareHandler,
} from '../routes'

export const mosaikHandler = new Hono()
  .get(
    '/mosaik/babelfee/',
    getMosaikBabelfeeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/babelfee/newoffer',
    getMosaikBabelfeeNewofferHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mosaik/babelfee/newoffer/doit',
    postMosaikBabelfeeNewofferDoitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    postMosaikBabelfeeNewofferNewInputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/babelfee/notificationcheck',
    getMosaikBabelfeeNotificationcheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/boxconsolidation/',
    getMosaikBoxconsolidationIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    getMosaikBoxconsolidationConsolidateP2pkaddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/tokenburn',
    getMosaikTokenburnHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mosaik/tokenburn/get/:uuid',
    getMosaikTokenburnGetUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mosaik/tokenburn/prepare',
    postMosaikTokenburnPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
