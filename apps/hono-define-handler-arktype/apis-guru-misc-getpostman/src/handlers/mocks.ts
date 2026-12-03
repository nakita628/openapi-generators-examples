import { Hono } from 'hono'
import {
  getMocksHandler,
  postMocksHandler,
  getMocksMockUidHandler,
  putMocksMockUidHandler,
  deleteMocksMockUidHandler,
  postMocksMockUidPublishHandler,
  deleteMocksMockUidUnpublishHandler,
} from '../routes'

export const mocksHandler = new Hono()
  .get(
    '/mocks',
    getMocksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mocks',
    postMocksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mocks/:mock_uid',
    getMocksMockUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mocks/:mock_uid',
    putMocksMockUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mocks/:mock_uid',
    deleteMocksMockUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mocks/:mock_uid/publish',
    postMocksMockUidPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    deleteMocksMockUidUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
