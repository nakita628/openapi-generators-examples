import { Hono } from 'hono'
import {
  getDockerEnvironmentIdContainersContainerIdGpusHandler,
  getDockerEnvironmentIdDashboardHandler,
  getDockerEnvironmentIdImagesHandler,
} from '../routes'

export const dockerHandler = new Hono()
  .get(
    '/docker/:environmentId/containers/:containerId/gpus',
    getDockerEnvironmentIdContainersContainerIdGpusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docker/:environmentId/dashboard',
    getDockerEnvironmentIdDashboardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docker/:environmentId/images',
    getDockerEnvironmentIdImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
