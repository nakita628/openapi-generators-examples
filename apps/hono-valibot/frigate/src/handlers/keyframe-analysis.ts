import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  sValidator('query', v.object({ camera: v.optional(v.string(), '') })),
  (c) => { throw new Error('Not implemented') },
)
