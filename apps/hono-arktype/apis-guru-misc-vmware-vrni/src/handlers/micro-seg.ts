import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RecommendedRulesRequestSchema } from '../components'

export const microSegHandler = new Hono()
  .post(
    '/micro-seg/recommended-rules',
    sValidator('json', RecommendedRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/micro-seg/recommended-rules/nsx',
    sValidator('json', RecommendedRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
