import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          received_before: Schema.optionalKey(Schema.String),
          received_after: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1H ago, as an RFC3339 timestamp')),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/:internalID/runs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ internalID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/runs/:runID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/runs/:runID/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ runID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signals',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signal to resume.  This is a unique string, and represents a single run waiting for the signal via `step.waitForSignal`.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The data to be sent to the waiting function run.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cancellations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cancellations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.annotate({
            description:
              'The client ID specified via the SDK for the app, eg: `new Inngest({ id: "this-id" })`',
          }),
          function_id: Schema.String.annotate({
            description: 'The function ID specified in the SDK',
          }),
          started_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          if: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cancellations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-inngest-env': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/webhooks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.suspend(() => CreateOrUpdateWebhookRequestBody)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
