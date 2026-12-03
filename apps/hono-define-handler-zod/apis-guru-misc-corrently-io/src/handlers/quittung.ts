import { Hono } from 'hono'
import {
  postQuittungCommitHandler,
  postQuittungCreateHandler,
  postQuittungPrepareHandler,
  postQuittungTseHandler,
  postQuittungTsedataHandler,
  postQuittungTsesignatureHandler,
  getQuittungZugferdHandler,
} from '../routes'

export const quittungHandler = new Hono()
  .post(
    '/quittung/commit',
    postQuittungCommitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quittung/create',
    postQuittungCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quittung/prepare',
    postQuittungPrepareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quittung/tse',
    postQuittungTseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quittung/tsedata',
    postQuittungTsedataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quittung/tsesignature',
    postQuittungTsesignatureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quittung/zugferd',
    getQuittungZugferdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
