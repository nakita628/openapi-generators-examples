import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const BaseMessageTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    client_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    ['to', 'from', 'message', 'message_type', 'channel'].every((key) => key in input),
  ),
)

export type BaseMessageType = Schema.Schema.Type<typeof BaseMessageTypeSchema>

export const AudioSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    audio: Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: ['https://example.com/audio.mp3'],
      }),
    }),
    message_type: Schema.optionalKey(
      Schema.Literal('audio').annotate({
        description: 'The type of message to send. You must provide `audio` in this field',
        jsonSchemaExamples: ['audio'],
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

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const ContextSchema = Schema.Struct({
  message_from: Schema.String.annotate({
    description:
      "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
    jsonSchemaExamples: ['447700900000'],
  }),
  message_uuid: Schema.String.annotate({
    description:
      "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
    jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  }),
  whatsapp_referred_product: Schema.optionalKey(
    Schema.Struct({
      catalog_id: Schema.String.annotate({
        description:
          "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
        jsonSchemaExamples: ['1267260820787549'],
      }),
      product_retailer_id: Schema.String.annotate({
        description:
          "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
        jsonSchemaExamples: ['r07qei73l7'],
      }),
    }).annotate({
      description:
        "An object containing details of a product from a `product` message being quoted or replied to using the 'Message Business' option.\n",
    }),
  ),
}).annotate({
  description:
    "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const CustomSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    custom: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
      }),
    ),
    message_type: Schema.optionalKey(
      Schema.Literal('custom').annotate({
        description: 'The type of message to send. You must provide `custom` in this field',
        jsonSchemaExamples: ['custom'],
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

export type Custom = Schema.Schema.Type<typeof CustomSchema>

export const ErrorChannelSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The specified channel is not supported.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Unsupported channel'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1100'],
  }),
}).annotate({ description: 'Unsupported channel' })

export type ErrorChannel = Schema.Schema.Type<typeof ErrorChannelSchema>

export const ErrorChannelParamsSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The value of one or more parameters is invalid.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  invalid_parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of invalid parameter',
            jsonSchemaExamples: ['messenger.category'],
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Reason of failure',
            jsonSchemaExamples: ['Must be one of `response`, `update` or `message_tag`.'],
          }),
        ),
      }),
    ),
  ),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid channel parameters'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1110'],
  }),
}).annotate({ description: 'Invalid channel parameters' })

export type ErrorChannelParams = Schema.Schema.Type<typeof ErrorChannelParamsSchema>

export const ErrorClientReferenceSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The client reference can be a string of up to 40 characters.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid client reference'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1060'],
  }),
}).annotate({ description: 'Invalid client reference' })

export type ErrorClientReference = Schema.Schema.Type<typeof ErrorClientReferenceSchema>

export const ErrorInternalSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['There was an error processing your request in the Platform.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Internal error'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
  }),
})

export type ErrorInternal = Schema.Schema.Type<typeof ErrorInternalSchema>

export const ErrorInvalidJsonSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: [
      "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
    ],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['The request body did not contain valid JSON'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors#invalid-json'],
  }),
}).annotate({ description: 'Invalid JSON' })

export type ErrorInvalidJson = Schema.Schema.Type<typeof ErrorInvalidJsonSchema>

export const ErrorMessageParamsSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The value of one or more parameters is invalid.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  invalid_parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of invalid parameter',
            jsonSchemaExamples: ['image.url'],
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Reason of failure',
            jsonSchemaExamples: ['is required.'],
          }),
        ),
      }),
    ),
  ),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid params'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1150'],
  }),
}).annotate({ description: 'Invalid message parameters' })

export type ErrorMessageParams = Schema.Schema.Type<typeof ErrorMessageParamsSchema>

export const ErrorMessageTypeSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The `to` parameter is invalid for the given channel.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid message type'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1140'],
  }),
}).annotate({ description: 'Invalid message type' })

export type ErrorMessageType = Schema.Schema.Type<typeof ErrorMessageTypeSchema>

export const ErrorPaymentRequiredSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: [
      'This request could not be performed due to your account balance being low.',
    ],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Low balance'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/#low-balance'],
  }),
})

export type ErrorPaymentRequired = Schema.Schema.Type<typeof ErrorPaymentRequiredSchema>

export const ErrorRecipientSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The `to` parameter is invalid for the given channel.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid recipient'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#110'],
  }),
}).annotate({ description: 'Invalid recipient' })

export type ErrorRecipient = Schema.Schema.Type<typeof ErrorRecipientSchema>

export const ErrorSenderSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['The `from` parameter is invalid for the given channel.'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Invalid sender'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1120'],
  }),
}).annotate({ description: 'Invalid sender' })

export type ErrorSender = Schema.Schema.Type<typeof ErrorSenderSchema>

export const ErrorThrottledSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['Please wait, then retry your request'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Rate Limit Hit'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
  }),
})

export type ErrorThrottled = Schema.Schema.Type<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedInvalidApplicationSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional information about the error',
        jsonSchemaExamples: ['Check your API key is correct and has been whitelisted'],
      }),
    ),
    instance: Schema.String.annotate({
      description: 'Internal Trace ID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Schema.String.annotate({
      description: 'Generic error message',
      jsonSchemaExamples: ['The crendentials provided do not have access to the requested product'],
    }),
    type: Schema.String.annotate({
      description: 'Link to error / remediation options',
      jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/#unprovisioned'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['details'].every((key) => key in input)))
  .annotate({ description: 'Invalid Application Type' })

export type ErrorUnauthorizedInvalidApplication = Schema.Schema.Type<
  typeof ErrorUnauthorizedInvalidApplicationSchema
>

export const ErrorUnauthorizedMissingCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional information about the error',
        jsonSchemaExamples: [
          "Check that you're using the correct credentials, and that your account has this feature enabled",
        ],
      }),
    ),
    instance: Schema.String.annotate({
      description: 'Internal Trace ID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Schema.String.annotate({
      description: 'Generic error message',
      jsonSchemaExamples: ['You did not provide correct credentials.'],
    }),
    type: Schema.String.annotate({
      description: 'Link to error / remediation options',
      jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/#unathorized'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['details'].every((key) => key in input)))
  .annotate({ description: 'Missing or Invalid Credentials' })

export type ErrorUnauthorizedMissingCredentials = Schema.Schema.Type<
  typeof ErrorUnauthorizedMissingCredentialsSchema
>

export const FileSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    file: Schema.Struct({
      url: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/file.pdf'] }),
    }),
    message_type: Schema.optionalKey(
      Schema.Literal('file').annotate({
        description: 'The type of message to send. You must provide `file` in this field',
        jsonSchemaExamples: ['file'],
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

export type File = Schema.Schema.Type<typeof FileSchema>

export const FromIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({ description: 'The ID of the message sender\n', jsonSchemaExamples: ['9876543210'] })

export type FromId = Schema.Schema.Type<typeof FromIdSchema>

export const FromNumberSchema = Schema.String.annotate({
  description:
    "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
  jsonSchemaExamples: ['447700900001'],
})

export type FromNumber = Schema.Schema.Type<typeof FromNumberSchema>

export const ImageSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    image: Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
        jsonSchemaExamples: ['https://example.com/image.jpg'],
      }),
    }),
    message_type: Schema.optionalKey(
      Schema.Literal('image').annotate({
        description: 'The type of message to send. You must provide `image` in this field',
        jsonSchemaExamples: ['image'],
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

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const MessageUuidSchema = Schema.String.annotate({
  description: 'The UUID of the message',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type MessageUuid = Schema.Schema.Type<typeof MessageUuidSchema>

export const TimestampSchema = Schema.String.annotate({
  description: 'The datetime of when the event occurred, in `ISO 8601` format.',
  jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'],
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const ToIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({ description: 'The ID of the message recipient\n', jsonSchemaExamples: ['0123456789'] })

export type ToId = Schema.Schema.Type<typeof ToIdSchema>

export const InboundMessengerMessageCommonSchema = Schema.Struct({
  channel: Schema.Literal('messenger').annotate({
    description: 'The channel that the message came in on',
    jsonSchemaExamples: ['messenger'],
  }),
  from: FromIdSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundMessengerMessageCommon = Schema.Schema.Type<
  typeof InboundMessengerMessageCommonSchema
>

export const InboundViberMessageCommonSchema = Schema.Struct({
  channel: Schema.Literal('viber_service').annotate({
    description: 'The channel that the message came in on',
    jsonSchemaExamples: ['viber_service'],
  }),
  context: Schema.optionalKey(
    Schema.Struct({
      message_uuid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the message being replied to.',
          jsonSchemaExamples: ['1234567890abcdef'],
        }),
      ),
    }).annotate({
      description:
        'Object containing contextual details for the inbound message when it is a response to another message.',
    }),
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundViberMessageCommon = Schema.Schema.Type<typeof InboundViberMessageCommonSchema>

export const LocationSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    location: Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Address of the location. Only displayed if `name` is present.',
          jsonSchemaExamples: ['23 Main St, Holmdel, NJ 07733, USA'],
        }),
      ),
      lat: Schema.Number.annotate({
        description: 'Latitude of the location.',
        jsonSchemaExamples: [40.34772],
      }),
      long: Schema.Number.annotate({
        description: 'Longitude of the location.',
        jsonSchemaExamples: [-74.18847],
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the location.',
          jsonSchemaExamples: ['Vonage'],
        }),
      ),
    }),
    message_type: Schema.optionalKey(
      Schema.Literal('location').annotate({
        description: 'The type of message to send. You must provide `location` in this field',
        jsonSchemaExamples: ['location'],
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

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const OrderSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('order').annotate({
        description: 'The type of message to send.',
        jsonSchemaExamples: ['order'],
      }),
    ),
    order: Schema.Struct({
      catalog_id: Schema.String.annotate({
        description: 'The ID of the catalog containing the products in this order.',
        jsonSchemaExamples: ['2806150799683508'],
      }),
      product_items: Schema.Array(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency code representing the currency for this specific item.',
              jsonSchemaExamples: ['USD'],
            }),
          ),
          item_price: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unit price for this specific item.',
              jsonSchemaExamples: ['9.99'],
            }),
          ),
          product_retailer_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the specific product being ordered.',
              jsonSchemaExamples: ['pk1v7rudbg'],
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quantity ordered for this specific item.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    }),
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

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const ProfileSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "The WhatsApp number's displayed profile name",
    jsonSchemaExamples: ['Jane Smith'],
  }),
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const ReplySchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('reply').annotate({
        description: 'The type of message to send. You must provide `custom` in this field.',
        jsonSchemaExamples: ['reply'],
      }),
    ),
    reply: Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A description that may be added to the interactive options presented (available only on interactive lists).',
          jsonSchemaExamples: ['Select 9am appointmaent time'],
        }),
      ),
      id: Schema.String.annotate({
        description: 'An identifier to help identify the exact interactive message response.',
        jsonSchemaExamples: ['row1'],
      }),
      title: Schema.String.annotate({
        description: 'The title displayed on the interactive option chosen.',
        jsonSchemaExamples: ['9am'],
      }),
    }),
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

export type Reply = Schema.Schema.Type<typeof ReplySchema>

export const TemplateParametersSchema = Schema.Array(Schema.String).annotate({
  description:
    'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
  jsonSchemaExamples: [['Verification', '2526', '5']],
})

export type TemplateParameters = Schema.Schema.Type<typeof TemplateParametersSchema>

export const TemplateSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('template').annotate({
        description: 'The type of message to send. You must provide `template` in this field',
        jsonSchemaExamples: ['template'],
      }),
    ),
    template: Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
        jsonSchemaExamples: ['9b6b4fcb_da19_4a26_8fe8_78074a91b584:verify'],
      }),
      parameters: Schema.optionalKey(TemplateParametersSchema),
    }),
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

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TextSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('text').annotate({
        description: 'The type of message to send. You must provide `text` in this field',
        jsonSchemaExamples: ['text'],
      }),
    ),
    text: Schema.String.annotate({
      jsonSchemaExamples: ['Nexmo Verification code: 12345.<br />Valid for 10 minutes.'],
    }),
  }).annotate({ description: 'The text of message to send.' })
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

export type Text = Schema.Schema.Type<typeof TextSchema>

export const ToNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 7, {
    expected: 'a string of at least 7 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 15, {
    expected: 'a string of at most 15 characters',
  }),
).annotate({
  description:
    "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
  jsonSchemaExamples: ['447700900000'],
})

export type ToNumber = Schema.Schema.Type<typeof ToNumberSchema>

export const UnsupportedSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.Literal('unsupported').annotate({
      description:
        'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
      jsonSchemaExamples: ['unsupported'],
    }),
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

export type Unsupported = Schema.Schema.Type<typeof UnsupportedSchema>

export const UsageSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Literal('EUR').annotate({
      description: 'The charge currency in ISO 4217 format.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The charge amount as a stringified number.',
      jsonSchemaExamples: ['0.0333'],
    }),
  ),
})

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const VideoSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('video').annotate({
        description: 'The type of message to send. You must provide `video` in this field',
        jsonSchemaExamples: ['video'],
      }),
    ),
    video: Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
        jsonSchemaExamples: ['https://example.com/video.mp4'],
      }),
    }),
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

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const ChannelOptionsMessengerSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('messenger').annotate({
      description: 'The channel to send to. You must provide `messenger` in this field',
      jsonSchemaExamples: ['messenger'],
    }),
  ),
  from: Schema.optionalKey(FromIdSchema),
  messenger: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['response', 'update', 'message_tag']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          jsonSchemaExamples: ['response'],
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
          jsonSchemaExamples: ['CONFIRMED_EVENT_UPDATE'],
        }),
      ),
    }),
  ),
  to: Schema.optionalKey(ToIdSchema),
})

export type ChannelOptionsMessenger = Schema.Schema.Type<typeof ChannelOptionsMessengerSchema>

export const ChannelOptionsMmsSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('mms').annotate({
      description: 'The channel to send to. You must provide `mms` in this field',
      jsonSchemaExamples: ['mms'],
    }),
  ),
  from: Schema.optionalKey(FromNumberSchema),
  to: Schema.optionalKey(ToNumberSchema),
})

export type ChannelOptionsMms = Schema.Schema.Type<typeof ChannelOptionsMmsSchema>

export const ChannelOptionsSmsSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('sms').annotate({
      description: 'The channel to send to. You must provide `sms` in this field',
      jsonSchemaExamples: ['sms'],
    }),
  ),
  from: Schema.optionalKey(FromNumberSchema),
  to: Schema.optionalKey(ToNumberSchema),
})

export type ChannelOptionsSms = Schema.Schema.Type<typeof ChannelOptionsSmsSchema>

export const ChannelOptionsViberSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('viber_service').annotate({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      jsonSchemaExamples: ['viber_service'],
    }),
  ),
  from: Schema.optionalKey(FromIdSchema),
  to: Schema.optionalKey(ToNumberSchema),
  viber_service: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['transaction', 'promotion']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        }),
      ),
      ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(30),
          Schema.isLessThanOrEqualTo(259200),
        ).annotate({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          jsonSchemaExamples: [600],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export type ChannelOptionsViber = Schema.Schema.Type<typeof ChannelOptionsViberSchema>

export const ChannelOptionsViberVideoSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('viber_service').annotate({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      jsonSchemaExamples: ['viber_service'],
    }),
  ),
  from: Schema.optionalKey(FromIdSchema),
  to: Schema.optionalKey(ToNumberSchema),
  viber_service: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['transaction', 'promotion']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        }),
      ),
      duration: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The duration of the video in seconds.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      file_size: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The file size of the video in MB.',
          jsonSchemaExamples: ['1'],
        }),
      ),
      ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(30),
          Schema.isLessThanOrEqualTo(259200),
        ).annotate({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          jsonSchemaExamples: [600],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export type ChannelOptionsViberVideo = Schema.Schema.Type<typeof ChannelOptionsViberVideoSchema>

export const ChannelOptionsViberWithButtonSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('viber_service').annotate({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      jsonSchemaExamples: ['viber_service'],
    }),
  ),
  from: Schema.optionalKey(FromIdSchema),
  to: Schema.optionalKey(ToNumberSchema),
  viber_service: Schema.optionalKey(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Struct({
          text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Text which is rendered on the action button.',
              jsonSchemaExamples: ['Find out more'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL which is requested when the action button is clicked.',
              jsonSchemaExamples: ['https://example.com/page1.html'],
            }),
          ),
        }).annotate({ description: 'Node for Viber action buttons.' }),
      ),
      category: Schema.optionalKey(
        Schema.Literals(['transaction', 'promotion']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        }),
      ),
      ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(30),
          Schema.isLessThanOrEqualTo(259200),
        ).annotate({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          jsonSchemaExamples: [600],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export type ChannelOptionsViberWithButton = Schema.Schema.Type<
  typeof ChannelOptionsViberWithButtonSchema
>

export const ChannelOptionsWhatsappSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literal('whatsapp').annotate({
      description: 'The channel to send to. You must provide `whatsapp` in this field',
      jsonSchemaExamples: ['whatsapp'],
    }),
  ),
  from: Schema.optionalKey(FromNumberSchema),
  to: Schema.optionalKey(ToNumberSchema),
})

export type ChannelOptionsWhatsapp = Schema.Schema.Type<typeof ChannelOptionsWhatsappSchema>

export const InboundMessageMMSSchema = Schema.Struct({
  channel: Schema.Literal('mms').annotate({
    description: 'The channel the message came in on',
    jsonSchemaExamples: ['mms'],
  }),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundMessageMMS = Schema.Schema.Type<typeof InboundMessageMMSSchema>

export const InboundMessageSMSSchema = Schema.Struct({
  channel: Schema.Literal('sms').annotate({
    description: 'The channel the message came in on',
    jsonSchemaExamples: ['sms'],
  }),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  sms: Schema.optionalKey(
    Schema.Struct({
      keyword: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The first word of the message sent to uppercase.',
          jsonSchemaExamples: ['HELLO'],
        }),
      ),
      num_messages: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
          jsonSchemaExamples: ['2'],
        }),
      ),
    }).annotate({ description: 'Channel specific metadata for SMS' }),
  ),
  text: Schema.String.annotate({
    description: 'The UTF-8 encoded text of the inbound message.\n',
    jsonSchemaExamples: ['Hello From Vonage!'],
  }),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
  usage: Schema.optionalKey(UsageSchema),
})

export type InboundMessageSMS = Schema.Schema.Type<typeof InboundMessageSMSSchema>

export const InboundWhatsAppMessageCommonSchema = Schema.Struct({
  channel: Schema.Literal('whatsapp').annotate({
    description: 'The channel that the message came in on',
    jsonSchemaExamples: ['whatsapp'],
  }),
  context: Schema.optionalKey(ContextSchema),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  profile: Schema.optionalKey(ProfileSchema),
  provider_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message from the channel provider, which may contain a description, error codes or other information',
    }),
  ),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundWhatsAppMessageCommon = Schema.Schema.Type<
  typeof InboundWhatsAppMessageCommonSchema
>

export const MessageStatusBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    client_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      }),
    ),
    error: Schema.optionalKey(
      Schema.Struct({
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
            jsonSchemaExamples: [
              'Throttled - You have exceeded the submission capacity allowed on this account. Please wait and retry',
            ],
          }),
        ),
        instance: Schema.optionalKey(
          Schema.String.annotate({
            description: "The record id of this error's occurrence.",
            jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
            jsonSchemaExamples: [1000],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The type of error encountered, follow URL for more details',
            jsonSchemaExamples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
          }),
        ),
      }).annotate({
        description:
          'If the message encountered a problem a descriptive error will be supplied in this object.',
      }),
    ),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    status: Schema.Literals(['submitted', 'delivered', 'rejected', 'undeliverable']).annotate({
      description: 'The status of the message.',
      jsonSchemaExamples: ['submitted'],
    }),
    timestamp: Schema.String.annotate({
      description: 'The datetime of when the event occurred, in `ISO 8601` format.',
      jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'],
    }),
    to: ToNumberSchema,
    usage: Schema.optionalKey(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.Literal('EUR').annotate({
            description: 'The charge currency in ISO 4217 format.',
            jsonSchemaExamples: ['EUR'],
          }),
        ),
        price: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The charge amount as a stringified number.',
            jsonSchemaExamples: ['0.0333'],
          }),
        ),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['channel'].every((key) => key in input)))

export type MessageStatusBase = Schema.Schema.Type<typeof MessageStatusBaseSchema>

export const MessageStatusMMSSchema = (() => {
  const M0 = MessageStatusBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Literal('mms').annotate({
        description: 'The channel sending to.',
        jsonSchemaExamples: ['mms'],
      }),
    ),
  }).annotate({ description: 'MMS' })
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

export type MessageStatusMMS = Schema.Schema.Type<typeof MessageStatusMMSSchema>

export const MessageStatusMessengerSchema = (() => {
  const M0 = MessageStatusBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Literal('messenger').annotate({
        description: 'The channel sending to.',
        jsonSchemaExamples: ['messenger'],
      }),
    ),
    from: Schema.optionalKey(FromIdSchema),
    status: Schema.optionalKey(
      Schema.Literals(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']).annotate({
        jsonSchemaExamples: ['read'],
      }),
    ),
    to: Schema.optionalKey(ToIdSchema),
  }).annotate({ description: 'Messenger' })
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

export type MessageStatusMessenger = Schema.Schema.Type<typeof MessageStatusMessengerSchema>

export const MessageStatusSMSSchema = (() => {
  const M0 = MessageStatusBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Literal('sms').annotate({
        description: 'The channel sending to.',
        jsonSchemaExamples: ['sms'],
      }),
    ),
  }).annotate({ description: 'SMS' })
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

export type MessageStatusSMS = Schema.Schema.Type<typeof MessageStatusSMSSchema>

export const MessageStatusViberSchema = (() => {
  const M0 = MessageStatusBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Literal('viber_service').annotate({
        description: 'The channel sending to.',
        jsonSchemaExamples: ['viber_service'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']).annotate({
        jsonSchemaExamples: ['read'],
      }),
    ),
  }).annotate({ description: 'Viber' })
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

export type MessageStatusViber = Schema.Schema.Type<typeof MessageStatusViberSchema>

export const MessageStatusWhatsAppSchema = (() => {
  const M0 = MessageStatusBaseSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Literal('whatsapp').annotate({
        description: 'The channel sending to.',
        jsonSchemaExamples: ['whatsapp'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']).annotate({
        jsonSchemaExamples: ['read'],
      }),
    ),
    usage: Schema.optionalKey(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.Literal('EUR').annotate({
            description: 'The charge currency in ISO 4217 format.',
            jsonSchemaExamples: ['EUR'],
          }),
        ),
        price: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
            jsonSchemaExamples: ['0.0333'],
          }),
        ),
      }),
    ),
    whatsapp: Schema.optionalKey(
      Schema.Struct({
        conversation: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the conversation.',
                jsonSchemaExamples: ['1234567890'],
              }),
            ),
            origin: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The conversation type.',
                    jsonSchemaExamples: ['user_initiated'],
                  }),
                ),
              }).annotate({
                description: 'An object contining data related to the origin of the conversation.',
              }),
            ),
          }).annotate({
            description:
              'An object contining data for the conversation to which the message relates.',
          }),
        ),
      }).annotate({
        description:
          'An object contining meta-data related to the WhatsApp message that triggered this callback. Only present for callbacks with a `status` of `delivered`.',
      }),
    ),
  }).annotate({ description: 'WhatsApp' })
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

export type MessageStatusWhatsApp = Schema.Schema.Type<typeof MessageStatusWhatsAppSchema>

export const VCardSchema = (() => {
  const M0 = BaseMessageTypeSchema
  const M1 = Schema.Struct({
    message_type: Schema.optionalKey(
      Schema.Literal('vcard').annotate({
        description: 'The type of message to send. You must provide `vcard` in this field',
        jsonSchemaExamples: ['vcard'],
      }),
    ),
    vcard: Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
        jsonSchemaExamples: ['https://example.com/conatact.vcf'],
      }),
    }),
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

export type VCard = Schema.Schema.Type<typeof VCardSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Union([
        (() => {
          const M0 = TextSchema
          const M1 = Schema.Struct({
            text: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
              }),
            ),
          })
          const M2 = ChannelOptionsSmsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]),
      Schema.Union([
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Struct({
            image: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({
                    description: 'Additional text to accompany the image.',
                    jsonSchemaExamples: ['Additional text to accompany the image.'],
                  }),
                ),
                url: Schema.String.annotate({
                  description:
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                  jsonSchemaExamples: ['https://example.com/image.jpg'],
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsMmsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = VCardSchema
          const M1 = Schema.Struct({
            vcard: Schema.optionalKey(
              Schema.Struct({
                url: Schema.String.annotate({
                  description: 'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                  jsonSchemaExamples: ['https://example.com/contact.vcf'],
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsMmsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = AudioSchema
          const M1 = Schema.Struct({
            audio: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({
                    description: 'Additional text to accompany the audio file.',
                    jsonSchemaExamples: ['Additional text to accompany the audio file.'],
                  }),
                ),
                url: Schema.String.annotate({
                  description: 'The URL of the audio attachment.\n',
                  jsonSchemaExamples: ['https://example.com/audio.mp3'],
                }),
              }),
            ),
            message_type: Schema.optionalKey(
              Schema.Literal('audio').annotate({
                description:
                  'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                jsonSchemaExamples: ['audio'],
              }),
            ),
          })
          const M2 = ChannelOptionsMmsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = VideoSchema
          const M1 = Schema.Struct({
            message_type: Schema.optionalKey(
              Schema.Literal('video').annotate({
                description:
                  'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                jsonSchemaExamples: ['video'],
              }),
            ),
            video: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({
                    description: 'Additional text to accompany the video file.',
                    jsonSchemaExamples: ['Additional text to accompany the video file.'],
                  }),
                ),
                url: Schema.String.annotate({
                  description: 'The URL of the video attachment.\n',
                  jsonSchemaExamples: ['https://example.com/video.mp4'],
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsMmsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]),
      Schema.Union([
        (() => {
          const M0 = TextSchema
          const M1 = Schema.Struct({
            text: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The text of message to send; limited to 4096 characters, including unicode.\n',
              }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = LocationSchema
          const M1 = Schema.Struct({
            text: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'The location to be sent in the message.\n' }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Struct({
            image: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 3000, {
                      expected: 'a string of at most 3000 characters',
                    }),
                  ).annotate({
                    description: 'Additional text to accompany the image.',
                    jsonSchemaExamples: ['Additional text to accompany the image.'],
                  }),
                ),
                url: Schema.String.annotate({
                  description:
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                  jsonSchemaExamples: ['https://example.com/image.jpg'],
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = AudioSchema
          const M1 = Schema.Struct({
            audio: Schema.optionalKey(
              Schema.Struct({
                url: Schema.Unknown.annotate({
                  description:
                    'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = VideoSchema
          const M1 = Schema.Struct({
            video: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Additional text to accompany the file.',
                    jsonSchemaExamples: ['Additional text.'],
                  }),
                ),
                url: Schema.Unknown.annotate({
                  description:
                    'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = FileSchema
          const M1 = Schema.Struct({
            file: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Additional text to accompany the file.',
                    jsonSchemaExamples: ['Additional text.'],
                  }),
                ),
                url: Schema.Unknown.annotate({
                  description:
                    'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                }),
              }),
            ),
          })
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = Schema.Unknown
          const M1 = TemplateSchema
          const M2 = ChannelOptionsWhatsappSchema
          const M3 = Schema.Struct({
            whatsapp: Schema.optionalKey(
              Schema.Struct({
                locale: Schema.String.annotate({
                  description:
                    'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                  jsonSchemaExamples: ['en_US'],
                }),
                policy: Schema.optionalKey(
                  Schema.Literal('deterministic').annotate({
                    description:
                      'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                    jsonSchemaExamples: ['deterministic'],
                  }),
                ),
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = Schema.Unknown
          const M1 = CustomSchema
          const M2 = ChannelOptionsWhatsappSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]),
      Schema.Union([
        (() => {
          const M0 = TextSchema
          const M1 = Schema.Struct({
            text: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The text of message to send; limited to 640 characters, including unicode.\n',
              }),
            ),
          })
          const M2 = ChannelOptionsMessengerSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Struct({
            image: Schema.optionalKey(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                    jsonSchemaExamples: ['https://example.com/image.jpg'],
                  }),
                ),
              }),
            ),
          })
          const M2 = ChannelOptionsMessengerSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = AudioSchema
          const M1 = Schema.Struct({
            audio: Schema.optionalKey(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                  }),
                ),
              }),
            ),
          })
          const M2 = ChannelOptionsMessengerSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = VideoSchema
          const M1 = Schema.Struct({
            video: Schema.optionalKey(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  }),
                ),
              }),
            ),
          })
          const M2 = ChannelOptionsMessengerSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = FileSchema
          const M1 = Schema.Struct({
            file: Schema.optionalKey(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  }),
                ),
              }),
            ),
          })
          const M2 = ChannelOptionsMessengerSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]),
      Schema.Union([
        (() => {
          const M0 = TextSchema
          const M1 = Schema.Struct({
            text: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The text of message to send; limited to 1000 characters, including unicode.\n',
              }),
            ),
          })
          const M2 = ChannelOptionsViberWithButtonSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Struct({
            image: Schema.optionalKey(
              Schema.Struct({
                caption: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A caption to accompany the image. Required if the message includes an action button.',
                    jsonSchemaExamples: ['Check out this new promotion'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    jsonSchemaExamples: ['https://example.com/image.jpg'],
                  }),
                ),
              }),
            ),
          })
          const M2 = ChannelOptionsViberWithButtonSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = VideoSchema
          const M1 = Schema.Struct({
            video: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Text caption to accompany message.',
                      jsonSchemaExamples: ['Check out this new video'],
                    }),
                  ),
                  thumb_url: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({
                    description: 'URL to an image file for a thumbnail preview of the video.',
                    jsonSchemaExamples: ['https://example.com/file1.jpg'],
                  }),
                  url: Schema.String.annotate({
                    description: 'The URL of the video attachment.',
                    jsonSchemaExamples: ['https://example.com/image.jpg'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  ['duration', 'file_size'].every((key) => key in input),
                ),
              ),
            ),
          })
          const M2 = ChannelOptionsViberVideoSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = FileSchema
          const M1 = Schema.Struct({
            file: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 25, {
                      expected: 'a string of at most 25 characters',
                    }),
                  ).annotate({
                    description: 'The name and extension of the file.',
                    jsonSchemaExamples: ['example.pdf'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                    jsonSchemaExamples: ['https://example.com/files/'],
                  }),
                ),
              }).annotate({
                description:
                  'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
              }),
            ),
          })
          const M2 = ChannelOptionsViberSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ message_uuid: Schema.optionalKey(MessageUuidSchema) }).annotate({
        description: 'SMS',
      }),
      Schema.Struct({ message_uuid: Schema.optionalKey(MessageUuidSchema) }).annotate({
        description: 'MMS',
      }),
      Schema.Struct({ message_uuid: Schema.optionalKey(MessageUuidSchema) }).annotate({
        description: 'WhatsApp',
      }),
      Schema.Struct({ message_uuid: Schema.optionalKey(MessageUuidSchema) }).annotate({
        description: 'Messenger',
      }),
      Schema.Struct({ message_uuid: Schema.optionalKey(MessageUuidSchema) }).annotate({
        description: 'Viber',
      }),
    ]),
  ),
})
