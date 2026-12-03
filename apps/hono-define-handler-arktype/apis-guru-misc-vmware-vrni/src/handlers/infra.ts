import { Hono } from 'hono'
import { getInfraNodesHandler, getInfraNodesIdHandler } from '../routes'

export const infraHandler = new Hono()
  .get(
    '/infra/nodes',
    getInfraNodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/infra/nodes/:id',
    getInfraNodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
