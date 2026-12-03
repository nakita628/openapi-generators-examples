import { Hono } from 'hono'
import {
  getAtsApplicantsHandler,
  postAtsApplicantsHandler,
  getAtsApplicantsIdHandler,
  getAtsJobsHandler,
  getAtsJobsIdHandler,
} from '../routes'

export const atsHandler = new Hono()
  .get(
    '/ats/applicants',
    getAtsApplicantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ats/applicants',
    postAtsApplicantsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ats/applicants/:id',
    getAtsApplicantsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ats/jobs',
    getAtsJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ats/jobs/:id',
    getAtsJobsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
