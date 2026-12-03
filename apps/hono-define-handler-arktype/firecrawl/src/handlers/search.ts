import { Hono } from 'hono'
import {
  postSearchHandler,
  postSearchJobIdFeedbackHandler,
  getSearchResearchPapersHandler,
  getSearchResearchPapersIdHandler,
  getSearchResearchPapersIdSimilarHandler,
  getSearchDeveloperHandler,
  postSearchDeveloperHandler,
  getSearchGovHandler,
  postSearchGovHandler,
} from '../routes'

export const searchHandler = new Hono()
  .post(
    '/search',
    postSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/:jobId/feedback',
    postSearchJobIdFeedbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/research/papers',
    getSearchResearchPapersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/research/papers/:id',
    getSearchResearchPapersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/research/papers/:id/similar',
    getSearchResearchPapersIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/developer',
    getSearchDeveloperHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/developer',
    postSearchDeveloperHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/gov',
    getSearchGovHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/gov',
    postSearchGovHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
