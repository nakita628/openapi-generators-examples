import { Hono } from 'hono'
import { getDeployTargetHandler, getDeployTargetIdHandler } from '../routes'

export const deployTargetHandler = new Hono()
  .get(
    '/deploy-target',
    getDeployTargetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy-target/:id',
    getDeployTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
