import { Hono } from 'hono'
import {
  getExternalLocationsHandler,
  postExternalLocationsHandler,
  getExternalLocationsNameHandler,
  deleteExternalLocationsNameHandler,
  patchExternalLocationsNameHandler,
} from '../routes'

export const externalLocationsHandler = new Hono()
  .get(
    '/external-locations',
    getExternalLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/external-locations',
    postExternalLocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/external-locations/:name',
    getExternalLocationsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/external-locations/:name',
    deleteExternalLocationsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/external-locations/:name',
    patchExternalLocationsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
