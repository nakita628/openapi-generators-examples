import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiKeySchema = Schema.String.annotate({
  description:
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
  jsonSchemaExamples: ['ap1k3y'],
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiSecretSchema = Schema.String.annotate({
  description:
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
  jsonSchemaExamples: ['230e6cf0709417176df1b4fc1e083adc'],
})

export type ApiSecret = Schema.Schema.Type<typeof ApiSecretSchema>

export const LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The link URL.',
      jsonSchemaExamples: ['/v1/applications/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
}).annotate({
  description:
    'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
})

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const KeysSchema = Schema.Struct({
  public_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
      jsonSchemaExamples: ['PUBLIC_KEY'],
    }),
  ),
}).annotate({ description: 'The Nexmo product that you access with this application.' })

export type Keys = Schema.Schema.Type<typeof KeysSchema>

export const MessagesSchema = Schema.Struct({
  webhooks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        endpoint: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
          jsonSchemaExamples: ['https://example.com/webhooks/status'],
        }),
        endpoint_type: Schema.Literals(['inbound_url', 'status_url']).annotate({
          jsonSchemaExamples: ['status_url'],
        }),
        http_method: Schema.Literals(['GET', 'POST']).annotate({
          description:
            'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
          jsonSchemaExamples: ['POST'],
        }),
      }),
    ),
  ),
}).annotate({ description: 'The Nexmo product that you access with this application.' })

export type Messages = Schema.Schema.Type<typeof MessagesSchema>

export const VoiceSchema = Schema.Struct({
  webhooks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        endpoint: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
          jsonSchemaExamples: ['https://example.com/webhooks/answer'],
        }),
        endpoint_type: Schema.Literals(['answer_url', 'event_url']).annotate({
          jsonSchemaExamples: ['answer_url'],
        }),
        http_method: Schema.Literals(['GET', 'POST']).annotate({
          description:
            'The HTTP method used to send event information to the `event_url` or `answer_url`.',
          jsonSchemaExamples: ['GET'],
        }),
      }),
    ),
  ),
}).annotate({ description: 'The Nexmo product that you access with this application.' })

export type Voice = Schema.Schema.Type<typeof VoiceSchema>

export const ApplicationSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksSchema),
  id: Schema.optionalKey(Schema.Unknown),
  keys: Schema.optionalKey(KeysSchema),
  messages: MessagesSchema,
  name: Schema.Unknown,
  voice: VoiceSchema,
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID allocated to your application by Nexmo.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of your application',
      jsonSchemaExamples: ['My Application'],
    }),
  ),
})

export type ApplicationBase = Schema.Schema.Type<typeof ApplicationBaseSchema>

export const KeysWithPrivateKeySchema = (() => {
  const M0 = KeysSchema
  const M1 = Schema.Struct({
    private_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
        jsonSchemaExamples: ['PRIVATE_KEY'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type KeysWithPrivateKey = Schema.Schema.Type<typeof KeysWithPrivateKeySchema>

export const ApplicationCreatedSchema = (() => {
  const M0 = ApplicationSchema
  const M1 = Schema.Struct({ keys: Schema.optionalKey(KeysWithPrivateKeySchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ApplicationCreated = Schema.Schema.Type<typeof ApplicationCreatedSchema>

export const ApplicationsSchema = Schema.Struct({
  _embedded: Schema.Unknown,
  _links: LinksSchema,
  count: Schema.Unknown,
  page_index: Schema.Unknown,
  page_size: Schema.Unknown,
})

export type Applications = Schema.Schema.Type<typeof ApplicationsSchema>

export const ApplicationsBaseSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      applications: Schema.optionalKey(
        Schema.Array(ApplicationSchema).annotate({
          description:
            'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
        }),
      ),
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items associated with your account.',
      jsonSchemaExamples: [1],
    }),
  ),
  page_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The offset from the first page.',
      jsonSchemaExamples: [1],
    }),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of items returned on each call to this endpoint. The default is 10 records.',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ApplicationsBase = Schema.Schema.Type<typeof ApplicationsBaseSchema>

export const ApiKeyQueryStringParamsSchema = Schema.String
export const ApiSecretQueryStringParamsSchema = Schema.String
export const AppIdParamsSchema = Schema.String

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      api_secret: Schema.String,
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationsSchema),
})

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      answer_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
          jsonSchemaExamples: ['GET'],
        }),
      ),
      answer_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
          jsonSchemaExamples: ['https://example.com/webhooks/answer'],
        }),
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      event_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
          jsonSchemaExamples: ['POST'],
        }),
      ),
      event_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
          jsonSchemaExamples: ['https://example.com/webhooks/event'],
        }),
      ),
      inbound_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
          jsonSchemaExamples: ['POST'],
        }),
      ),
      inbound_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
          jsonSchemaExamples: ['https://example.com/webhooks/inbound'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of your application.',
        jsonSchemaExamples: ['My Application'],
      }),
      status_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
          jsonSchemaExamples: ['POST'],
        }),
      ),
      status_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
          jsonSchemaExamples: ['https://example.com/webhooks/status'],
        }),
      ),
      type: Schema.Literals(['voice', 'messages']).annotate({
        description:
          'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
        jsonSchemaExamples: ['voice'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationCreatedSchema),
})

export const getAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, api_secret: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const putAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      answer_method: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('GET'))).annotate(
        {
          description:
            'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
          jsonSchemaExamples: ['GET'],
        },
      ),
      answer_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
          jsonSchemaExamples: ['https://example.com/webhooks/answer'],
        }),
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      event_method: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('POST'))).annotate(
        {
          description:
            'The HTTP method used to send event information to `event_url`. The default value is POST.',
          jsonSchemaExamples: ['POST'],
        },
      ),
      event_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'Nexmo sends event information asynchronously to this URL when status changes.',
          jsonSchemaExamples: ['https://example.com/webhooks/event'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of your application.',
        jsonSchemaExamples: ['UpdatedApplication'],
      }),
      type: Schema.Literals(['voice', 'messages']).annotate({
        description:
          "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
        jsonSchemaExamples: ['voice'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const deleteAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })),
})
