import { Hono } from 'hono'
import { getFlowsHubListHandler, getFlowsHubGetIdHandler } from '../routes'

export const flowsHandler = new Hono()
  .get(
    '/flows/hub/list',
    getFlowsHubListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/hub/get/:id',
    getFlowsHubGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
