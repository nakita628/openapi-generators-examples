import { Hono } from 'hono'
import {
  getParametersHandler,
  putParametersHandler,
  getParametersParameterIdHandler,
  postParametersParameterIdHandler,
  deleteParametersParameterIdHandler,
} from '../routes'

export const parametersHandler = new Hono()
  .get(
    '/parameters',
    getParametersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/parameters',
    putParametersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/parameters/:parameterId',
    getParametersParameterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/parameters/:parameterId',
    postParametersParameterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/parameters/:parameterId',
    deleteParametersParameterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
