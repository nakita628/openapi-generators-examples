import { Hono } from 'hono'
import {
  getIlmPolicyPolicyHandler,
  putIlmPolicyPolicyHandler,
  deleteIlmPolicyPolicyHandler,
  getIlmPolicyHandler,
  getIlmStatusHandler,
  postIlmMigrateToDataTiersHandler,
  postIlmMoveIndexHandler,
  postIlmStartHandler,
  postIlmStopHandler,
} from '../routes'

export const ilmHandler = new Hono()
  .get(
    '/_ilm/policy/:policy',
    getIlmPolicyPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ilm/policy/:policy',
    putIlmPolicyPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ilm/policy/:policy',
    deleteIlmPolicyPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ilm/policy',
    getIlmPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ilm/status',
    getIlmStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ilm/migrate_to_data_tiers',
    postIlmMigrateToDataTiersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ilm/move/:index',
    postIlmMoveIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ilm/start',
    postIlmStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ilm/stop',
    postIlmStopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
