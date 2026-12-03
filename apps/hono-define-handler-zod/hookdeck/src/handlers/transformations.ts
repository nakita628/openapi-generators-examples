import { Hono } from 'hono'
import {
  getTransformationsHandler,
  putTransformationsHandler,
  postTransformationsHandler,
  getTransformationsIdHandler,
  putTransformationsIdHandler,
  deleteTransformationsIdHandler,
  putTransformationsRunHandler,
  getTransformationsIdExecutionsHandler,
  getTransformationsIdExecutionsExecutionIdHandler,
} from '../routes'

export const transformationsHandler = new Hono()
  .get(
    '/transformations',
    getTransformationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transformations',
    putTransformationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transformations',
    postTransformationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transformations/:id',
    getTransformationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transformations/:id',
    putTransformationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transformations/:id',
    deleteTransformationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transformations/run',
    putTransformationsRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transformations/:id/executions',
    getTransformationsIdExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transformations/:id/executions/:execution_id',
    getTransformationsIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
