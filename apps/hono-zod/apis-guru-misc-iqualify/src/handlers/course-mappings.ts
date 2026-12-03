import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const courseMappingsHandler = new Hono()
  .get('/course-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    sValidator('param', z.object({ externalCourseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', z.object({ offeringId: z.string(), externalCourseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator('param', z.object({ offeringId: z.string(), externalCourseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
