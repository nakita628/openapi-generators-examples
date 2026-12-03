import { Hono } from 'hono'
import {
  getDestinationsHandler,
  putDestinationsHandler,
  postDestinationsHandler,
  getDestinationsIdHandler,
  putDestinationsIdHandler,
  deleteDestinationsIdHandler,
  putDestinationsIdDisableHandler,
  putDestinationsIdArchiveHandler,
  putDestinationsIdEnableHandler,
  putDestinationsIdUnarchiveHandler,
} from '../routes'

export const destinationsHandler = new Hono()
  .get(
    '/destinations',
    getDestinationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations',
    putDestinationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/destinations',
    postDestinationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/destinations/:id',
    getDestinationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations/:id',
    putDestinationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/destinations/:id',
    deleteDestinationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations/:id/disable',
    putDestinationsIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations/:id/archive',
    putDestinationsIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations/:id/enable',
    putDestinationsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/destinations/:id/unarchive',
    putDestinationsIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
