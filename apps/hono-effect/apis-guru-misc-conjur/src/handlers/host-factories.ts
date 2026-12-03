import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        annotations: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Annotations to apply to the new host',
            jsonSchemaExamples: [{ description: 'new db host', puppet: 'true' }],
          }),
        ),
        id: Schema.String.annotate({
          description:
            'Identifier of the host to be created. It will be created within the account of the host factory.',
          jsonSchemaExamples: ['my-new-host'],
        }),
      }).annotate({ jsonSchemaExamples: [{ id: 'new-host' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
