import { Hono } from 'hono'
import {
  getSuppressionsHandler,
  postSuppressionsHandler,
  postSuppressionsBatchAddHandler,
  postSuppressionsBatchRemoveHandler,
  getSuppressionsSuppressionHandler,
  deleteSuppressionsSuppressionHandler,
} from '../routes'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    getSuppressionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/suppressions',
    postSuppressionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/suppressions/batch/add',
    postSuppressionsBatchAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/suppressions/batch/remove',
    postSuppressionsBatchRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suppressions/:suppression',
    getSuppressionsSuppressionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suppressions/:suppression',
    deleteSuppressionsSuppressionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
