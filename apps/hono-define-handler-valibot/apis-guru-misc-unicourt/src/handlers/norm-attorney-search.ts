import { Hono } from 'hono'
import {
  getNormAttorneySearchHandler,
  getNormAttorneySearchNormAttorneySearchIdHandler,
} from '../routes'

export const normAttorneySearchHandler = new Hono()
  .get(
    '/normAttorneySearch',
    getNormAttorneySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normAttorneySearch/:normAttorneySearchId',
    getNormAttorneySearchNormAttorneySearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
