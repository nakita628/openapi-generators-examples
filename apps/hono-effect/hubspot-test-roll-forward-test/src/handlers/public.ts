import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const publicHandler = new Hono()
  .get('/public/api/versioning/test/2026-09/widgets', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
