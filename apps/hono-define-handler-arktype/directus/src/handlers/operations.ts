import { Hono } from 'hono'
import {
  getOperationsHandler,
  postOperationsHandler,
  deleteOperationsHandler,
  patchOperationsHandler,
  getOperationsIdHandler,
  deleteOperationsIdHandler,
  patchOperationsIdHandler,
} from '../routes'

export const operationsHandler = new Hono()
  .get(
    '/operations',
    getOperationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operations',
    postOperationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/operations',
    deleteOperationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/operations',
    patchOperationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/operations/:id',
    getOperationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/operations/:id',
    deleteOperationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/operations/:id',
    patchOperationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
