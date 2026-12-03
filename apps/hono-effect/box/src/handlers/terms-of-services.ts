import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_type: Schema.optionalKey(Schema.Literals(['external', 'managed'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          tos_type: Schema.optionalKey(
            Schema.Literals(['external', 'managed']).annotate({
              description: 'The type of user to set the terms of\nservice for.',
              jsonSchemaExamples: ['managed'],
            }),
          ),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
