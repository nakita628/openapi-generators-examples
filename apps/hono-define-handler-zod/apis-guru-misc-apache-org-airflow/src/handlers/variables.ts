import { Hono } from 'hono'
import {
  getVariablesHandler,
  postVariablesHandler,
  getVariablesVariableKeyHandler,
  deleteVariablesVariableKeyHandler,
  patchVariablesVariableKeyHandler,
} from '../routes'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    getVariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variables',
    postVariablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variables/:variable_key',
    getVariablesVariableKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/variables/:variable_key',
    deleteVariablesVariableKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/variables/:variable_key',
    patchVariablesVariableKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
