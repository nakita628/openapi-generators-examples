import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          ownerId: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({
            description:
              'The ID of the owner (team or personal user) whose resources should be returned',
          }),
          url: Schema.String,
          name: Schema.String,
          enabled: Schema.Boolean,
          eventFilter: Schema.Array(
            Schema.suspend(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          ).annotate({
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          eventFilter: Schema.optionalKey(
            Schema.suspend(
              () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sentBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sentAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
