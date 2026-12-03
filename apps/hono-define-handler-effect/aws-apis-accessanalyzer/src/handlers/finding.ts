import { Hono } from 'hono'
import { getFindingIdAnalyzerArnHandler, putFindingHandler, postFindingHandler } from '../routes'

export const findingHandler = new Hono()
  .get(
    '/finding/:id#analyzerArn',
    getFindingIdAnalyzerArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/finding',
    putFindingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/finding',
    postFindingHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
