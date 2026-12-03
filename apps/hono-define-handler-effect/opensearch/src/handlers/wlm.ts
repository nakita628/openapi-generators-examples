import { Hono } from 'hono'
import {
  getWlmQueryGroupHandler,
  putWlmQueryGroupHandler,
  getWlmQueryGroupNameHandler,
  putWlmQueryGroupNameHandler,
  deleteWlmQueryGroupNameHandler,
} from '../routes'

export const wlmHandler = new Hono()
  .get(
    '/_wlm/query_group',
    getWlmQueryGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_wlm/query_group',
    putWlmQueryGroupHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_wlm/query_group/:name',
    getWlmQueryGroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_wlm/query_group/:name',
    putWlmQueryGroupNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_wlm/query_group/:name',
    deleteWlmQueryGroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
