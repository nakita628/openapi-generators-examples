import { Elysia } from 'elysia'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .get('/jobs/db_clock', () => { throw new Error('Not implemented') }, {
    response: { 200: JobsModel.getDbClockResponse200 },
    detail: { tags: ['job'], summary: 'get db clock', operationId: 'getDbClock' },
  })
  .get('/jobs/completed/count_by_tag', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.countJobsByTagQuery,
    response: { 200: JobsModel.countJobsByTagResponse200 },
    detail: { tags: ['job'], summary: 'Count jobs by tag', operationId: 'countJobsByTag' },
  })
