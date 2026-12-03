import { Hono } from 'hono'
import {
  deleteV1NameHandler,
  patchV1NameHandler,
  deleteV1NameAnswersDeleteHandler,
  getV1ParentHandler,
  postV1ParentHandler,
  getV1ParentAnswersHandler,
  postV1ParentAnswersUpsertHandler,
} from '../routes'

export const v1Handler = new Hono()
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name/answers:delete',
    deleteV1NameAnswersDeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent',
    getV1ParentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent',
    postV1ParentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/answers',
    getV1ParentAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/answers:upsert',
    postV1ParentAnswersUpsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
