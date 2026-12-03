import { Hono } from 'hono'
import { getGenaiModelsHandler, getGenaiRolesHandler, postGenaiProbeHandler } from '../routes'

export const genaiHandler = new Hono()
  .get(
    '/genai/models',
    getGenaiModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genai/roles',
    getGenaiRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/genai/probe',
    postGenaiProbeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
