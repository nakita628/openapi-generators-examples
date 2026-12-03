import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  sValidator('query', z.object({ camera: z.string().default('').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
