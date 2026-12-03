import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const SubscriptionSchema = Schema.Struct({
  '@context': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://mercure.rocks/'] }),
  ),
  active: Schema.Boolean,
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  lastEventID: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
    }),
  ),
  payload: Schema.optionalKey(Schema.Struct({})),
  subscriber: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'],
  }),
  topic: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/{selector}'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['Subscription'] }),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  '@context': Schema.String.annotate({ jsonSchemaExamples: ['https://mercure.rocks/'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  lastEventID: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
  }),
  subscriptions: Schema.Array(SubscriptionSchema),
  type: Schema.String.annotate({ jsonSchemaExamples: ['Subscriptions'] }),
})

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'Preferred for server to server',
  scheme: 'bearer',
  type: 'http',
}
export const CookieSecurityScheme = {
  description:
    'Preferred for web browsers (the cookie name may change depending on the configuration)',
  in: 'cookie',
  name: 'mercureAuthorization',
  type: 'apiKey',
}

export const _401Response = { description: 'Not authorized (missing or invalid JWT).' }

export const getWellKnownMercureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'Last-Event-ID': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'last-event-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postWellKnownMercureHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.String.annotate({
        description: 'The content of the new version of this topic.',
      }),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The topic's revision identifier: it will be used as the SSE's `id` property.",
        }),
      ),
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
      topic: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({
        description:
          'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
      }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: "The SSE's `event` property (a specific event type).",
        }),
      ),
    }),
  ),
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})

export const getWellKnownMercureSubscriptionsTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})

export const getWellKnownMercureSubscriptionsTopicSubscriberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ topic: Schema.String, subscriber: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})
