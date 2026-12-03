import { Hono } from 'hono'
import { getKeyframeAnalysisHandler } from '../routes'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  getKeyframeAnalysisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
