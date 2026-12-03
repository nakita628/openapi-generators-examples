import { Hono } from 'hono'
import {
  getAs2StationsHandler,
  postAs2StationsHandler,
  getAs2StationsIdHandler,
  deleteAs2StationsIdHandler,
  patchAs2StationsIdHandler,
} from '../routes'

export const as2StationsHandler = new Hono()
  .get(
    '/as2_stations',
    getAs2StationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/as2_stations',
    postAs2StationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/as2_stations/:id',
    getAs2StationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/as2_stations/:id',
    deleteAs2StationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/as2_stations/:id',
    patchAs2StationsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
