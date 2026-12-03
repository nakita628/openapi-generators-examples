import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const courseMappingsHandler = new Hono()
  .get('/course-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    sValidator('param', type({ externalCourseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', type({ offeringId: 'string', externalCourseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', type({ offeringId: 'string', externalCourseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
