import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RecommendedRulesRequestSchema } from '../components'

export const microSegHandler = new Hono()
  .post(
    '/micro-seg/recommended-rules',
    tbValidator('json', RecommendedRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/micro-seg/recommended-rules/nsx',
    tbValidator('json', RecommendedRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
