import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_id: Schema.String, user_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tos: Schema.Struct({
            type: Schema.Literal('terms_of_service').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['terms_of_service'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of terms of service.',
              jsonSchemaExamples: ['1232132'],
            }),
          }).annotate({ description: 'The terms of service to set the status for.' }),
          user: Schema.Struct({
            type: Schema.Literal('user').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['user'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of user.',
              jsonSchemaExamples: ['3423423'],
            }),
          }).annotate({ description: 'The user to set the status for.' }),
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_user_status_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
