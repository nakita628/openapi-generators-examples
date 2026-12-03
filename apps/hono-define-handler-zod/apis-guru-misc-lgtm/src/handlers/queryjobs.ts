import { Hono } from 'hono'
import {
  postQueryjobsHandler,
  getQueryjobsQueryjobIdHandler,
  getQueryjobsQueryjobIdResultsHandler,
  getQueryjobsQueryjobIdResultsProjectIdHandler,
} from '../routes'

export const queryjobsHandler = new Hono()
  .post(
    '/queryjobs',
    postQueryjobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queryjobs/:queryjob-id',
    getQueryjobsQueryjobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queryjobs/:queryjob-id/results',
    getQueryjobsQueryjobIdResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queryjobs/:queryjob-id/results/:project-id',
    getQueryjobsQueryjobIdResultsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
