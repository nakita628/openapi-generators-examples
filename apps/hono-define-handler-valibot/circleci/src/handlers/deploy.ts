import { Hono } from 'hono'
import {
  getDeployEnvironmentsHandler,
  getDeployEnvironmentsEnvironmentIdHandler,
  getDeployComponentsHandler,
  getDeployComponentsComponentIdHandler,
  getDeployComponentsComponentIdVersionsHandler,
} from '../routes'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    getDeployEnvironmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy/environments/:environment_id',
    getDeployEnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy/components',
    getDeployComponentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy/components/:component_id',
    getDeployComponentsComponentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy/components/:component_id/versions',
    getDeployComponentsComponentIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
