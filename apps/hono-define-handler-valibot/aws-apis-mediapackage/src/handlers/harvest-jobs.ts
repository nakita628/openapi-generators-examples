import { Hono } from 'hono'
import { getHarvestJobsHandler, postHarvestJobsHandler, getHarvestJobsIdHandler } from '../routes'

export const harvestJobsHandler = new Hono()
  .get(
    '/harvest_jobs',
    getHarvestJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/harvest_jobs',
    postHarvestJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/harvest_jobs/:id',
    getHarvestJobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
