import { Hono } from 'hono'
import {
  postFunctionsCompileHandler,
  postFunctionsDryrunsHandler,
  getFunctionsDryrunsIdHandler,
  postFunctionsDeploymentsHandler,
  getFunctionsDeploymentsIdHandler,
} from '../routes'

export const functionsHandler = new Hono()
  .post(
    '/functions/compile',
    postFunctionsCompileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/dryruns',
    postFunctionsDryrunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/dryruns/:id',
    getFunctionsDryrunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions/deployments',
    postFunctionsDeploymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/deployments/:id',
    getFunctionsDeploymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
