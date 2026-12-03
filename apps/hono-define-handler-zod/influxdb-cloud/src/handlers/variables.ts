import { Hono } from 'hono'
import {
  getVariablesVariableIDLabelsHandler,
  postVariablesVariableIDLabelsHandler,
  deleteVariablesVariableIDLabelsLabelIDHandler,
  getVariablesHandler,
  postVariablesHandler,
  getVariablesVariableIDHandler,
  putVariablesVariableIDHandler,
  deleteVariablesVariableIDHandler,
  patchVariablesVariableIDHandler,
} from '../routes'

export const variablesHandler = new Hono()
  .get(
    '/variables/:variableID/labels',
    getVariablesVariableIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variables/:variableID/labels',
    postVariablesVariableIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    deleteVariablesVariableIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variables',
    getVariablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variables',
    postVariablesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variables/:variableID',
    getVariablesVariableIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/variables/:variableID',
    putVariablesVariableIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/variables/:variableID',
    deleteVariablesVariableIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/variables/:variableID',
    patchVariablesVariableIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
