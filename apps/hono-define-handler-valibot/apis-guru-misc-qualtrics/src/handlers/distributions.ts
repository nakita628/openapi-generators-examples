import { Hono } from 'hono'
import {
  getDistributionsHandler,
  postDistributionsHandler,
  getDistributionsDistributionIdLinksHandler,
} from '../routes'

export const distributionsHandler = new Hono()
  .get(
    '/distributions',
    getDistributionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/distributions',
    postDistributionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/distributions/:DistributionId/links',
    getDistributionsDistributionIdLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
