import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.annotate({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            jsonSchemaExamples: ['applicationId'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
