import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const courseMappingsHandler = new Hono()
  .get('/course-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    tbValidator('param', Type.Object({ externalCourseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    tbValidator(
      'param',
      Type.Object({ offeringId: Type.String(), externalCourseId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    tbValidator(
      'param',
      Type.Object({ offeringId: Type.String(), externalCourseId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
