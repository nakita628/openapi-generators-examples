import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  tbValidator('query', Type.Object({ camera: Type.Optional(Type.String({ default: '' })) })),
  (c) => { throw new Error('Not implemented') },
)
