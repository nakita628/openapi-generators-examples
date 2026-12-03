import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A name to assign to the webhook' }),
          url: Schema.String.annotate({
            description: 'The URL ZEIT will post to when events happen',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
