import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const menusHandler = new Hono()
  .get('/menus', (c) => { throw new Error('Not implemented') })
  .post(
    '/menus/:menuId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ menuId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.instanceOf(File),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
