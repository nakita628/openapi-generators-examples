import { Hono } from 'hono'
import {
  getResourcesResourceArnHandler,
  getResourcesIndexHandler,
  getResourcesResourceArnRecoveryPointsIndexHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/:resourceArn',
    getResourcesResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/',
    getResourcesIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:resourceArn/recovery-points/',
    getResourcesResourceArnRecoveryPointsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
