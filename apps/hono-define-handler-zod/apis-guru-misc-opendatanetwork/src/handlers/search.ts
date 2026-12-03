import { Hono } from 'hono'
import { getSearchV1DatasetHandler, getSearchV1QuestionHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/v1/dataset',
    getSearchV1DatasetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/v1/question',
    getSearchV1QuestionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
