import { Hono } from 'hono'
import {
  postTestsHandler,
  getTestsServiceServiceIdHandler,
  getTestsServiceServiceIdCountHandler,
  getTestsIdHandler,
  getTestsIdMessagesTestCaseIdHandler,
  postTestsIdTestCaseResultHandler,
  getTestsIdEventsTestCaseIdHandler,
} from '../routes'

export const testsHandler = new Hono()
  .post(
    '/tests',
    postTestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tests/service/:serviceId',
    getTestsServiceServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tests/service/:serviceId/count',
    getTestsServiceServiceIdCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tests/:id',
    getTestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    getTestsIdMessagesTestCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tests/:id/testCaseResult',
    postTestsIdTestCaseResultHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tests/:id/events/:testCaseId',
    getTestsIdEventsTestCaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
