import { Hono } from 'hono'
import {
  getScriptsHandler,
  postScriptsHandler,
  getScriptsScriptIdHandler,
  putScriptsScriptIdHandler,
  deleteScriptsScriptIdHandler,
} from '../routes'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    getScriptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scripts',
    postScriptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/:scriptId',
    getScriptsScriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scripts/:scriptId',
    putScriptsScriptIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scripts/:scriptId',
    deleteScriptsScriptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
