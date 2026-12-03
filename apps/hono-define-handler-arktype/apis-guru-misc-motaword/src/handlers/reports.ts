import { Hono } from 'hono'
import {
  postReportsFilterHandler,
  postReportsLanguagePairsHandler,
  postReportsProjectsHandler,
  postReportsQaHandler,
  postReportsUsersHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .post(
    '/reports/filter',
    postReportsFilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/language-pairs',
    postReportsLanguagePairsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/projects',
    postReportsProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/qa',
    postReportsQaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reports/users',
    postReportsUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
