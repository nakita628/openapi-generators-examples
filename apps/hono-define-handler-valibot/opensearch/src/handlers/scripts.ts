import { Hono } from 'hono'
import {
  getScriptsIdHandler,
  putScriptsIdHandler,
  postScriptsIdHandler,
  deleteScriptsIdHandler,
  putScriptsIdContextHandler,
  postScriptsIdContextHandler,
  getScriptsPainlessExecuteHandler,
  postScriptsPainlessExecuteHandler,
} from '../routes'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    getScriptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_scripts/:id',
    putScriptsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_scripts/:id',
    postScriptsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_scripts/:id',
    deleteScriptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_scripts/:id/:context',
    putScriptsIdContextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_scripts/:id/:context',
    postScriptsIdContextHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_scripts/painless/_execute',
    getScriptsPainlessExecuteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_scripts/painless/_execute',
    postScriptsPainlessExecuteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
