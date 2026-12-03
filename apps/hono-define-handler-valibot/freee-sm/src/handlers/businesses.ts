import { Hono } from 'hono'
import {
  getBusinessesHandler,
  postBusinessesHandler,
  getBusinessesIdHandler,
  patchBusinessesIdHandler,
  postBusinessesIdCancellationHandler,
  postBusinessesIdCloseHandler,
  postBusinessesIdReopenHandler,
} from '../routes'

export const businessesHandler = new Hono()
  .get(
    '/businesses',
    getBusinessesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses',
    postBusinessesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:id',
    getBusinessesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:id',
    patchBusinessesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:id/cancellation',
    postBusinessesIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:id/close',
    postBusinessesIdCloseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:id/reopen',
    postBusinessesIdReopenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
