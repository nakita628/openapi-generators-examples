import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          match_urlpattern: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          last_event_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'last-event-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.String.annotate({
            description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
          }),
          data: Schema.String.annotate({
            description: 'The content of the new version of this topic.',
          }),
          private: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'To mark an update as private. If not provided, this update will be public.',
              }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The topic's revision identifier: it will be used as the SSE's `id` property.",
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "The SSE's `event` property (a specific event type).",
            }),
          ),
          retry: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: "The SSE's `retry` property (the reconnection time)." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ match_type: Schema.String, match: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_type: Schema.String,
          match: Schema.String,
          subscriber: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
