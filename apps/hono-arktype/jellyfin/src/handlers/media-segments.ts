import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MediaSegmentTypeSchema } from '../components'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  sValidator('param', type({ itemId: 'string.uuid' })),
  sValidator(
    'query',
    type({
      'includeSegmentTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaSegmentTypeSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
