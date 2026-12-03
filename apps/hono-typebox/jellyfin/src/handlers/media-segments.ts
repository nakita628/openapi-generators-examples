import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MediaSegmentTypeSchema } from '../components'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
  tbValidator(
    'query',
    Type.Object({ includeSegmentTypes: Type.Optional(Type.Array(MediaSegmentTypeSchema)) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
