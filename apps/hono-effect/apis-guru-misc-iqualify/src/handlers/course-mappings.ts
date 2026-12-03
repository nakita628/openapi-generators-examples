import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const courseMappingsHandler = new Hono()
  .get('/course-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ externalCourseId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
