import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const courseMappingsHandler = new Hono()
  .get('/course-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    sValidator('param', v.object({ externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', v.object({ offeringId: v.string(), externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', v.object({ offeringId: v.string(), externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
