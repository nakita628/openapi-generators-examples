import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  sValidator('query', type({ 'camera?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
