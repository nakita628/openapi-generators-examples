import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NWSOfficeIdSchema } from '../components'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, briefingId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, headlineId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, imageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
