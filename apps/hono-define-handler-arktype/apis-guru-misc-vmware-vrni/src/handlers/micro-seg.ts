import { Hono } from 'hono'
import {
  postMicroSegRecommendedRulesHandler,
  postMicroSegRecommendedRulesNsxHandler,
} from '../routes'

export const microSegHandler = new Hono()
  .post(
    '/micro-seg/recommended-rules',
    postMicroSegRecommendedRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/micro-seg/recommended-rules/nsx',
    postMicroSegRecommendedRulesNsxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
