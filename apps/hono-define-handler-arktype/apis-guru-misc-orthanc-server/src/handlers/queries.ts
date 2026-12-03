import { Hono } from 'hono'
import {
  getQueriesHandler,
  getQueriesIdHandler,
  deleteQueriesIdHandler,
  getQueriesIdAnswersHandler,
  getQueriesIdAnswersIndexHandler,
  getQueriesIdAnswersIndexContentHandler,
  postQueriesIdAnswersIndexQueryInstancesHandler,
  postQueriesIdAnswersIndexQuerySeriesHandler,
  postQueriesIdAnswersIndexQueryStudiesHandler,
  postQueriesIdAnswersIndexRetrieveHandler,
  getQueriesIdLevelHandler,
  getQueriesIdModalityHandler,
  getQueriesIdQueryHandler,
  postQueriesIdRetrieveHandler,
} from '../routes'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    getQueriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id',
    getQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/queries/:id',
    deleteQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/answers',
    getQueriesIdAnswersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/answers/:index',
    getQueriesIdAnswersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/answers/:index/content',
    getQueriesIdAnswersIndexContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    postQueriesIdAnswersIndexQueryInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    postQueriesIdAnswersIndexQuerySeriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    postQueriesIdAnswersIndexQueryStudiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    postQueriesIdAnswersIndexRetrieveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/level',
    getQueriesIdLevelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/modality',
    getQueriesIdModalityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/queries/:id/query',
    getQueriesIdQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/queries/:id/retrieve',
    postQueriesIdRetrieveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
