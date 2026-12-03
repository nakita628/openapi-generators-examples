import { Hono } from 'hono'
import {
  getSlmPolicyPolicyIdHandler,
  putSlmPolicyPolicyIdHandler,
  deleteSlmPolicyPolicyIdHandler,
  putSlmPolicyPolicyIdExecuteHandler,
  postSlmExecuteRetentionHandler,
  getSlmPolicyHandler,
  getSlmStatsHandler,
  getSlmStatusHandler,
  postSlmStartHandler,
  postSlmStopHandler,
} from '../routes'

export const slmHandler = new Hono()
  .get(
    '/_slm/policy/:policy_id',
    getSlmPolicyPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_slm/policy/:policy_id',
    putSlmPolicyPolicyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_slm/policy/:policy_id',
    deleteSlmPolicyPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_slm/policy/:policy_id/_execute',
    putSlmPolicyPolicyIdExecuteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_slm/_execute_retention',
    postSlmExecuteRetentionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_slm/policy',
    getSlmPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_slm/stats',
    getSlmStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_slm/status',
    getSlmStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_slm/start',
    postSlmStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_slm/stop',
    postSlmStopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
