import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BaseMessageTypeSchema = v.pipe(
  v.looseObject({
    client_ref: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client reference of up to 100 characters. The reference will be present in every message status.',
        ),
      ),
    ),
  }),
  v.check((input) =>
    ['to', 'from', 'message', 'message_type', 'channel'].every((key) => key in input),
  ),
)

export type BaseMessageType = v.InferOutput<typeof BaseMessageTypeSchema>

export const AudioSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    audio: v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://example.com/audio.mp3'] }),
      ),
    }),
    message_type: v.optional(
      v.pipe(
        v.literal('audio'),
        v.description('The type of message to send. You must provide `audio` in this field'),
        v.metadata({ examples: ['audio'] }),
      ),
    ),
  }),
])

export type Audio = v.InferOutput<typeof AudioSchema>

export const ContextSchema = v.pipe(
  v.object({
    message_from: v.pipe(
      v.string(),
      v.description(
        "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
      ),
      v.metadata({ examples: ['447700900000'] }),
    ),
    message_uuid: v.pipe(
      v.string(),
      v.description(
        "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
      ),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
    whatsapp_referred_product: v.optional(
      v.pipe(
        v.object({
          catalog_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            ),
            v.metadata({ examples: ['1267260820787549'] }),
          ),
          product_retailer_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            ),
            v.metadata({ examples: ['r07qei73l7'] }),
          ),
        }),
        v.description(
          "An object containing details of a product from a `product` message being quoted or replied to using the 'Message Business' option.\n",
        ),
      ),
    ),
  }),
  v.description(
    "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
  ),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const CustomSchema = v.intersect([
  BaseMessageTypeSchema,
  v.partial(
    v.object({
      custom: v.pipe(
        v.any(),
        v.description(
          'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
        ),
      ),
      message_type: v.pipe(
        v.literal('custom'),
        v.description('The type of message to send. You must provide `custom` in this field'),
        v.metadata({ examples: ['custom'] }),
      ),
    }),
  ),
])

export type Custom = v.InferOutput<typeof CustomSchema>

export const ErrorChannelSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The specified channel is not supported.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Unsupported channel'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1100'] }),
    ),
  }),
  v.description('Unsupported channel'),
)

export type ErrorChannel = v.InferOutput<typeof ErrorChannelSchema>

export const ErrorChannelParamsSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The value of one or more parameters is invalid.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    invalid_parameters: v.optional(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Name of invalid parameter'),
              v.metadata({ examples: ['messenger.category'] }),
            ),
            reason: v.pipe(
              v.string(),
              v.description('Reason of failure'),
              v.metadata({ examples: ['Must be one of `response`, `update` or `message_tag`.'] }),
            ),
          }),
        ),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid channel parameters'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1110'] }),
    ),
  }),
  v.description('Invalid channel parameters'),
)

export type ErrorChannelParams = v.InferOutput<typeof ErrorChannelParamsSchema>

export const ErrorClientReferenceSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The client reference can be a string of up to 40 characters.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid client reference'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1060'] }),
    ),
  }),
  v.description('Invalid client reference'),
)

export type ErrorClientReference = v.InferOutput<typeof ErrorClientReferenceSchema>

export const ErrorInternalSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('Additional information about the error'),
    v.metadata({ examples: ['There was an error processing your request in the Platform.'] }),
  ),
  instance: v.pipe(
    v.string(),
    v.description('Internal Trace ID'),
    v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Generic error message'),
    v.metadata({ examples: ['Internal error'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('Link to error / remediation options'),
    v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'] }),
  ),
})

export type ErrorInternal = v.InferOutput<typeof ErrorInternalSchema>

export const ErrorInvalidJsonSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({
        examples: [
          "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
        ],
      }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['The request body did not contain valid JSON'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-json'] }),
    ),
  }),
  v.description('Invalid JSON'),
)

export type ErrorInvalidJson = v.InferOutput<typeof ErrorInvalidJsonSchema>

export const ErrorMessageParamsSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The value of one or more parameters is invalid.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    invalid_parameters: v.optional(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Name of invalid parameter'),
              v.metadata({ examples: ['image.url'] }),
            ),
            reason: v.pipe(
              v.string(),
              v.description('Reason of failure'),
              v.metadata({ examples: ['is required.'] }),
            ),
          }),
        ),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid params'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1150'] }),
    ),
  }),
  v.description('Invalid message parameters'),
)

export type ErrorMessageParams = v.InferOutput<typeof ErrorMessageParamsSchema>

export const ErrorMessageTypeSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The `to` parameter is invalid for the given channel.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid message type'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1140'] }),
    ),
  }),
  v.description('Invalid message type'),
)

export type ErrorMessageType = v.InferOutput<typeof ErrorMessageTypeSchema>

export const ErrorPaymentRequiredSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('Additional information about the error'),
    v.metadata({
      examples: ['This request could not be performed due to your account balance being low.'],
    }),
  ),
  instance: v.pipe(
    v.string(),
    v.description('Internal Trace ID'),
    v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Generic error message'),
    v.metadata({ examples: ['Low balance'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('Link to error / remediation options'),
    v.metadata({ examples: ['https://developer.nexmo.com/api-errors/#low-balance'] }),
  ),
})

export type ErrorPaymentRequired = v.InferOutput<typeof ErrorPaymentRequiredSchema>

export const ErrorRecipientSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The `to` parameter is invalid for the given channel.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid recipient'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#110'] }),
    ),
  }),
  v.description('Invalid recipient'),
)

export type ErrorRecipient = v.InferOutput<typeof ErrorRecipientSchema>

export const ErrorSenderSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('Additional information about the error'),
      v.metadata({ examples: ['The `from` parameter is invalid for the given channel.'] }),
    ),
    instance: v.pipe(
      v.string(),
      v.description('Internal Trace ID'),
      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Generic error message'),
      v.metadata({ examples: ['Invalid sender'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Link to error / remediation options'),
      v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1120'] }),
    ),
  }),
  v.description('Invalid sender'),
)

export type ErrorSender = v.InferOutput<typeof ErrorSenderSchema>

export const ErrorThrottledSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('Additional information about the error'),
    v.metadata({ examples: ['Please wait, then retry your request'] }),
  ),
  instance: v.pipe(
    v.string(),
    v.description('Internal Trace ID'),
    v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Generic error message'),
    v.metadata({ examples: ['Rate Limit Hit'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('Link to error / remediation options'),
    v.metadata({ examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'] }),
  ),
})

export type ErrorThrottled = v.InferOutput<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedInvalidApplicationSchema = v.pipe(
  v.pipe(
    v.looseObject({
      detail: v.optional(
        v.pipe(
          v.string(),
          v.description('Additional information about the error'),
          v.metadata({ examples: ['Check your API key is correct and has been whitelisted'] }),
        ),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({
          examples: ['The crendentials provided do not have access to the requested product'],
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors/#unprovisioned'] }),
      ),
    }),
    v.check((input) => ['details'].every((key) => key in input)),
  ),
  v.description('Invalid Application Type'),
)

export type ErrorUnauthorizedInvalidApplication = v.InferOutput<
  typeof ErrorUnauthorizedInvalidApplicationSchema
>

export const ErrorUnauthorizedMissingCredentialsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      detail: v.optional(
        v.pipe(
          v.string(),
          v.description('Additional information about the error'),
          v.metadata({
            examples: [
              "Check that you're using the correct credentials, and that your account has this feature enabled",
            ],
          }),
        ),
      ),
      instance: v.pipe(
        v.string(),
        v.description('Internal Trace ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Generic error message'),
        v.metadata({ examples: ['You did not provide correct credentials.'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Link to error / remediation options'),
        v.metadata({ examples: ['https://developer.nexmo.com/api-errors/#unathorized'] }),
      ),
    }),
    v.check((input) => ['details'].every((key) => key in input)),
  ),
  v.description('Missing or Invalid Credentials'),
)

export type ErrorUnauthorizedMissingCredentials = v.InferOutput<
  typeof ErrorUnauthorizedMissingCredentialsSchema
>

export const FileSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    file: v.object({
      url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/file.pdf'] })),
    }),
    message_type: v.optional(
      v.pipe(
        v.literal('file'),
        v.description('The type of message to send. You must provide `file` in this field'),
        v.metadata({ examples: ['file'] }),
      ),
    ),
  }),
])

export type File = v.InferOutput<typeof FileSchema>

export const FromIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('The ID of the message sender\n'),
  v.metadata({ examples: ['9876543210'] }),
)

export type FromId = v.InferOutput<typeof FromIdSchema>

export const FromNumberSchema = v.pipe(
  v.string(),
  v.description(
    "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
  ),
  v.metadata({ examples: ['447700900001'] }),
)

export type FromNumber = v.InferOutput<typeof FromNumberSchema>

export const ImageSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    image: v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
        ),
        v.metadata({ examples: ['https://example.com/image.jpg'] }),
      ),
    }),
    message_type: v.optional(
      v.pipe(
        v.literal('image'),
        v.description('The type of message to send. You must provide `image` in this field'),
        v.metadata({ examples: ['image'] }),
      ),
    ),
  }),
])

export type Image = v.InferOutput<typeof ImageSchema>

export const MessageUuidSchema = v.pipe(
  v.string(),
  v.description('The UUID of the message'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type MessageUuid = v.InferOutput<typeof MessageUuidSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.description('The datetime of when the event occurred, in `ISO 8601` format.'),
  v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ToIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('The ID of the message recipient\n'),
  v.metadata({ examples: ['0123456789'] }),
)

export type ToId = v.InferOutput<typeof ToIdSchema>

export const InboundMessengerMessageCommonSchema = v.object({
  channel: v.pipe(
    v.literal('messenger'),
    v.description('The channel that the message came in on'),
    v.metadata({ examples: ['messenger'] }),
  ),
  from: FromIdSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundMessengerMessageCommon = v.InferOutput<
  typeof InboundMessengerMessageCommonSchema
>

export const InboundViberMessageCommonSchema = v.object({
  channel: v.pipe(
    v.literal('viber_service'),
    v.description('The channel that the message came in on'),
    v.metadata({ examples: ['viber_service'] }),
  ),
  context: v.optional(
    v.pipe(
      v.partial(
        v.object({
          message_uuid: v.pipe(
            v.string(),
            v.description('The ID of the message being replied to.'),
            v.metadata({ examples: ['1234567890abcdef'] }),
          ),
        }),
      ),
      v.description(
        'Object containing contextual details for the inbound message when it is a response to another message.',
      ),
    ),
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundViberMessageCommon = v.InferOutput<typeof InboundViberMessageCommonSchema>

export const LocationSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    location: v.object({
      address: v.optional(
        v.pipe(
          v.string(),
          v.description('Address of the location. Only displayed if `name` is present.'),
          v.metadata({ examples: ['23 Main St, Holmdel, NJ 07733, USA'] }),
        ),
      ),
      lat: v.pipe(
        v.number(),
        v.description('Latitude of the location.'),
        v.metadata({ examples: [40.34772] }),
      ),
      long: v.pipe(
        v.number(),
        v.description('Longitude of the location.'),
        v.metadata({ examples: [-74.18847] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the location.'),
          v.metadata({ examples: ['Vonage'] }),
        ),
      ),
    }),
    message_type: v.optional(
      v.pipe(
        v.literal('location'),
        v.description('The type of message to send. You must provide `location` in this field'),
        v.metadata({ examples: ['location'] }),
      ),
    ),
  }),
])

export type Location = v.InferOutput<typeof LocationSchema>

export const OrderSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.optional(
      v.pipe(
        v.literal('order'),
        v.description('The type of message to send.'),
        v.metadata({ examples: ['order'] }),
      ),
    ),
    order: v.object({
      catalog_id: v.pipe(
        v.string(),
        v.description('The ID of the catalog containing the products in this order.'),
        v.metadata({ examples: ['2806150799683508'] }),
      ),
      product_items: v.array(
        v.partial(
          v.object({
            currency: v.pipe(
              v.string(),
              v.description('The currency code representing the currency for this specific item.'),
              v.metadata({ examples: ['USD'] }),
            ),
            item_price: v.pipe(
              v.string(),
              v.description('The unit price for this specific item.'),
              v.metadata({ examples: ['9.99'] }),
            ),
            product_retailer_id: v.pipe(
              v.string(),
              v.description('The ID of the specific product being ordered.'),
              v.metadata({ examples: ['pk1v7rudbg'] }),
            ),
            quantity: v.pipe(
              v.string(),
              v.description('The quantity ordered for this specific item.'),
              v.metadata({ examples: ['1'] }),
            ),
          }),
        ),
      ),
    }),
  }),
])

export type Order = v.InferOutput<typeof OrderSchema>

export const ProfileSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description("The WhatsApp number's displayed profile name"),
    v.metadata({ examples: ['Jane Smith'] }),
  ),
})

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ReplySchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.optional(
      v.pipe(
        v.literal('reply'),
        v.description('The type of message to send. You must provide `custom` in this field.'),
        v.metadata({ examples: ['reply'] }),
      ),
    ),
    reply: v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description that may be added to the interactive options presented (available only on interactive lists).',
          ),
          v.metadata({ examples: ['Select 9am appointmaent time'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('An identifier to help identify the exact interactive message response.'),
        v.metadata({ examples: ['row1'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title displayed on the interactive option chosen.'),
        v.metadata({ examples: ['9am'] }),
      ),
    }),
  }),
])

export type Reply = v.InferOutput<typeof ReplySchema>

export const TemplateParametersSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
  ),
  v.metadata({ examples: [['Verification', '2526', '5']] }),
)

export type TemplateParameters = v.InferOutput<typeof TemplateParametersSchema>

export const TemplateSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.optional(
      v.pipe(
        v.literal('template'),
        v.description('The type of message to send. You must provide `template` in this field'),
        v.metadata({ examples: ['template'] }),
      ),
    ),
    template: v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
        ),
        v.metadata({ examples: ['9b6b4fcb_da19_4a26_8fe8_78074a91b584:verify'] }),
      ),
      parameters: v.optional(TemplateParametersSchema),
    }),
  }),
])

export type Template = v.InferOutput<typeof TemplateSchema>

export const TextSchema = v.intersect([
  BaseMessageTypeSchema,
  v.pipe(
    v.object({
      message_type: v.optional(
        v.pipe(
          v.literal('text'),
          v.description('The type of message to send. You must provide `text` in this field'),
          v.metadata({ examples: ['text'] }),
        ),
      ),
      text: v.pipe(
        v.string(),
        v.metadata({ examples: ['Nexmo Verification code: 12345.<br />Valid for 10 minutes.'] }),
      ),
    }),
    v.description('The text of message to send.'),
  ),
])

export type Text = v.InferOutput<typeof TextSchema>

export const ToNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(15)),
  v.description(
    "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
  ),
  v.metadata({ examples: ['447700900000'] }),
)

export type ToNumber = v.InferOutput<typeof ToNumberSchema>

export const UnsupportedSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.pipe(
      v.literal('unsupported'),
      v.description(
        'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
      ),
      v.metadata({ examples: ['unsupported'] }),
    ),
  }),
])

export type Unsupported = v.InferOutput<typeof UnsupportedSchema>

export const UsageSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.literal('EUR'),
      v.description('The charge currency in ISO 4217 format.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    price: v.pipe(
      v.string(),
      v.description('The charge amount as a stringified number.'),
      v.metadata({ examples: ['0.0333'] }),
    ),
  }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const VideoSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.optional(
      v.pipe(
        v.literal('video'),
        v.description('The type of message to send. You must provide `video` in this field'),
        v.metadata({ examples: ['video'] }),
      ),
    ),
    video: v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
        ),
        v.metadata({ examples: ['https://example.com/video.mp4'] }),
      ),
    }),
  }),
])

export type Video = v.InferOutput<typeof VideoSchema>

export const ChannelOptionsMessengerSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('messenger'),
      v.description('The channel to send to. You must provide `messenger` in this field'),
      v.metadata({ examples: ['messenger'] }),
    ),
    from: FromIdSchema,
    messenger: v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['response', 'update', 'message_tag']),
          v.description(
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          ),
          v.metadata({ examples: ['response'] }),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
          ),
          v.metadata({ examples: ['CONFIRMED_EVENT_UPDATE'] }),
        ),
      }),
    ),
    to: ToIdSchema,
  }),
)

export type ChannelOptionsMessenger = v.InferOutput<typeof ChannelOptionsMessengerSchema>

export const ChannelOptionsMmsSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('mms'),
      v.description('The channel to send to. You must provide `mms` in this field'),
      v.metadata({ examples: ['mms'] }),
    ),
    from: FromNumberSchema,
    to: ToNumberSchema,
  }),
)

export type ChannelOptionsMms = v.InferOutput<typeof ChannelOptionsMmsSchema>

export const ChannelOptionsSmsSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('sms'),
      v.description('The channel to send to. You must provide `sms` in this field'),
      v.metadata({ examples: ['sms'] }),
    ),
    from: FromNumberSchema,
    to: ToNumberSchema,
  }),
)

export type ChannelOptionsSms = v.InferOutput<typeof ChannelOptionsSmsSchema>

export const ChannelOptionsViberSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('viber_service'),
      v.description('The channel to send to. You must provide `viber_service` in this field'),
      v.metadata({ examples: ['viber_service'] }),
    ),
    from: FromIdSchema,
    to: ToNumberSchema,
    viber_service: v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['transaction', 'promotion']),
          v.description(
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          ),
        ),
        ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(259200)),
          v.description(
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          ),
          v.metadata({ examples: [600] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          ),
        ),
      }),
    ),
  }),
)

export type ChannelOptionsViber = v.InferOutput<typeof ChannelOptionsViberSchema>

export const ChannelOptionsViberVideoSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('viber_service'),
      v.description('The channel to send to. You must provide `viber_service` in this field'),
      v.metadata({ examples: ['viber_service'] }),
    ),
    from: FromIdSchema,
    to: ToNumberSchema,
    viber_service: v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['transaction', 'promotion']),
          v.description(
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          ),
        ),
        duration: v.pipe(
          v.string(),
          v.description('The duration of the video in seconds.'),
          v.metadata({ examples: ['123'] }),
        ),
        file_size: v.pipe(
          v.string(),
          v.description('The file size of the video in MB.'),
          v.metadata({ examples: ['1'] }),
        ),
        ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(259200)),
          v.description(
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          ),
          v.metadata({ examples: [600] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          ),
        ),
      }),
    ),
  }),
)

export type ChannelOptionsViberVideo = v.InferOutput<typeof ChannelOptionsViberVideoSchema>

export const ChannelOptionsViberWithButtonSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('viber_service'),
      v.description('The channel to send to. You must provide `viber_service` in this field'),
      v.metadata({ examples: ['viber_service'] }),
    ),
    from: FromIdSchema,
    to: ToNumberSchema,
    viber_service: v.partial(
      v.object({
        action: v.pipe(
          v.partial(
            v.object({
              text: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(30)),
                v.description('Text which is rendered on the action button.'),
                v.metadata({ examples: ['Find out more'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('A URL which is requested when the action button is clicked.'),
                v.metadata({ examples: ['https://example.com/page1.html'] }),
              ),
            }),
          ),
          v.description('Node for Viber action buttons.'),
        ),
        category: v.pipe(
          v.picklist(['transaction', 'promotion']),
          v.description(
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          ),
        ),
        ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(259200)),
          v.description(
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          ),
          v.metadata({ examples: [600] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          ),
        ),
      }),
    ),
  }),
)

export type ChannelOptionsViberWithButton = v.InferOutput<
  typeof ChannelOptionsViberWithButtonSchema
>

export const ChannelOptionsWhatsappSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.literal('whatsapp'),
      v.description('The channel to send to. You must provide `whatsapp` in this field'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    from: FromNumberSchema,
    to: ToNumberSchema,
  }),
)

export type ChannelOptionsWhatsapp = v.InferOutput<typeof ChannelOptionsWhatsappSchema>

export const InboundMessageMMSSchema = v.object({
  channel: v.pipe(
    v.literal('mms'),
    v.description('The channel the message came in on'),
    v.metadata({ examples: ['mms'] }),
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundMessageMMS = v.InferOutput<typeof InboundMessageMMSSchema>

export const InboundMessageSMSSchema = v.object({
  channel: v.pipe(
    v.literal('sms'),
    v.description('The channel the message came in on'),
    v.metadata({ examples: ['sms'] }),
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  sms: v.optional(
    v.pipe(
      v.partial(
        v.object({
          keyword: v.pipe(
            v.string(),
            v.description('The first word of the message sent to uppercase.'),
            v.metadata({ examples: ['HELLO'] }),
          ),
          num_messages: v.pipe(
            v.string(),
            v.description(
              'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
            ),
            v.metadata({ examples: ['2'] }),
          ),
        }),
      ),
      v.description('Channel specific metadata for SMS'),
    ),
  ),
  text: v.pipe(
    v.string(),
    v.description('The UTF-8 encoded text of the inbound message.\n'),
    v.metadata({ examples: ['Hello From Vonage!'] }),
  ),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
  usage: v.optional(UsageSchema),
})

export type InboundMessageSMS = v.InferOutput<typeof InboundMessageSMSSchema>

export const InboundWhatsAppMessageCommonSchema = v.object({
  channel: v.pipe(
    v.literal('whatsapp'),
    v.description('The channel that the message came in on'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  context: v.optional(ContextSchema),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  profile: v.optional(ProfileSchema),
  provider_message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A message from the channel provider, which may contain a description, error codes or other information',
      ),
    ),
  ),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundWhatsAppMessageCommon = v.InferOutput<typeof InboundWhatsAppMessageCommonSchema>

export const MessageStatusBaseSchema = v.pipe(
  v.looseObject({
    client_ref: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client reference of up to 100 characters. The reference will be present in every message status.',
        ),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.partial(
          v.object({
            detail: v.pipe(
              v.string(),
              v.description(
                'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
              ),
              v.metadata({
                examples: [
                  'Throttled - You have exceeded the submission capacity allowed on this account. Please wait and retry',
                ],
              }),
            ),
            instance: v.pipe(
              v.string(),
              v.description("The record id of this error's occurrence."),
              v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
            ),
            title: v.pipe(
              v.string(),
              v.description(
                'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
              ),
              v.metadata({ examples: [1000] }),
            ),
            type: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The type of error encountered, follow URL for more details'),
              v.metadata({
                examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
              }),
            ),
          }),
        ),
        v.description(
          'If the message encountered a problem a descriptive error will be supplied in this object.',
        ),
      ),
    ),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    status: v.pipe(
      v.picklist(['submitted', 'delivered', 'rejected', 'undeliverable']),
      v.description('The status of the message.'),
      v.metadata({ examples: ['submitted'] }),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('The datetime of when the event occurred, in `ISO 8601` format.'),
      v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
    ),
    to: ToNumberSchema,
    usage: v.optional(
      v.partial(
        v.object({
          currency: v.pipe(
            v.literal('EUR'),
            v.description('The charge currency in ISO 4217 format.'),
            v.metadata({ examples: ['EUR'] }),
          ),
          price: v.pipe(
            v.string(),
            v.description('The charge amount as a stringified number.'),
            v.metadata({ examples: ['0.0333'] }),
          ),
        }),
      ),
    ),
  }),
  v.check((input) => ['channel'].every((key) => key in input)),
)

export type MessageStatusBase = v.InferOutput<typeof MessageStatusBaseSchema>

export const MessageStatusMMSSchema = v.intersect([
  MessageStatusBaseSchema,
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.literal('mms'),
          v.description('The channel sending to.'),
          v.metadata({ examples: ['mms'] }),
        ),
      }),
    ),
    v.description('MMS'),
  ),
])

export type MessageStatusMMS = v.InferOutput<typeof MessageStatusMMSSchema>

export const MessageStatusMessengerSchema = v.intersect([
  MessageStatusBaseSchema,
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.literal('messenger'),
          v.description('The channel sending to.'),
          v.metadata({ examples: ['messenger'] }),
        ),
        from: FromIdSchema,
        status: v.pipe(
          v.picklist(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']),
          v.metadata({ examples: ['read'] }),
        ),
        to: ToIdSchema,
      }),
    ),
    v.description('Messenger'),
  ),
])

export type MessageStatusMessenger = v.InferOutput<typeof MessageStatusMessengerSchema>

export const MessageStatusSMSSchema = v.intersect([
  MessageStatusBaseSchema,
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.literal('sms'),
          v.description('The channel sending to.'),
          v.metadata({ examples: ['sms'] }),
        ),
      }),
    ),
    v.description('SMS'),
  ),
])

export type MessageStatusSMS = v.InferOutput<typeof MessageStatusSMSSchema>

export const MessageStatusViberSchema = v.intersect([
  MessageStatusBaseSchema,
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.literal('viber_service'),
          v.description('The channel sending to.'),
          v.metadata({ examples: ['viber_service'] }),
        ),
        status: v.pipe(
          v.picklist(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']),
          v.metadata({ examples: ['read'] }),
        ),
      }),
    ),
    v.description('Viber'),
  ),
])

export type MessageStatusViber = v.InferOutput<typeof MessageStatusViberSchema>

export const MessageStatusWhatsAppSchema = v.intersect([
  MessageStatusBaseSchema,
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.literal('whatsapp'),
          v.description('The channel sending to.'),
          v.metadata({ examples: ['whatsapp'] }),
        ),
        status: v.pipe(
          v.picklist(['submitted', 'delivered', 'rejected', 'undeliverable', 'read']),
          v.metadata({ examples: ['read'] }),
        ),
        usage: v.partial(
          v.object({
            currency: v.pipe(
              v.literal('EUR'),
              v.description('The charge currency in ISO 4217 format.'),
              v.metadata({ examples: ['EUR'] }),
            ),
            price: v.pipe(
              v.string(),
              v.description(
                'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
              ),
              v.metadata({ examples: ['0.0333'] }),
            ),
          }),
        ),
        whatsapp: v.pipe(
          v.partial(
            v.object({
              conversation: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The id of the conversation.'),
                      v.metadata({ examples: ['1234567890'] }),
                    ),
                    origin: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description('The conversation type.'),
                            v.metadata({ examples: ['user_initiated'] }),
                          ),
                        }),
                      ),
                      v.description(
                        'An object contining data related to the origin of the conversation.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An object contining data for the conversation to which the message relates.',
                ),
              ),
            }),
          ),
          v.description(
            'An object contining meta-data related to the WhatsApp message that triggered this callback. Only present for callbacks with a `status` of `delivered`.',
          ),
        ),
      }),
    ),
    v.description('WhatsApp'),
  ),
])

export type MessageStatusWhatsApp = v.InferOutput<typeof MessageStatusWhatsAppSchema>

export const VCardSchema = v.intersect([
  BaseMessageTypeSchema,
  v.object({
    message_type: v.optional(
      v.pipe(
        v.literal('vcard'),
        v.description('The type of message to send. You must provide `vcard` in this field'),
        v.metadata({ examples: ['vcard'] }),
      ),
    ),
    vcard: v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
        ),
        v.metadata({ examples: ['https://example.com/conatact.vcf'] }),
      ),
    }),
  }),
])

export type VCard = v.InferOutput<typeof VCardSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postHandler = defineHandler({
  json: v.union([
    v.union([
      v.intersect([
        TextSchema,
        v.partial(
          v.object({
            text: v.pipe(
              v.any(),
              v.description(
                'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
              ),
            ),
          }),
        ),
        ChannelOptionsSmsSchema,
      ]),
    ]),
    v.union([
      v.intersect([
        ImageSchema,
        v.partial(
          v.object({
            image: v.object({
              caption: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('Additional text to accompany the image.'),
                  v.metadata({ examples: ['Additional text to accompany the image.'] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                ),
                v.metadata({ examples: ['https://example.com/image.jpg'] }),
              ),
            }),
          }),
        ),
        ChannelOptionsMmsSchema,
      ]),
      v.intersect([
        VCardSchema,
        v.partial(
          v.object({
            vcard: v.object({
              url: v.pipe(
                v.string(),
                v.description('The URL of the vCard attachment.\n\nSupports `.vcf` only.\n'),
                v.metadata({ examples: ['https://example.com/contact.vcf'] }),
              ),
            }),
          }),
        ),
        ChannelOptionsMmsSchema,
      ]),
      v.intersect([
        AudioSchema,
        v.partial(
          v.object({
            audio: v.object({
              caption: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('Additional text to accompany the audio file.'),
                  v.metadata({ examples: ['Additional text to accompany the audio file.'] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('The URL of the audio attachment.\n'),
                v.metadata({ examples: ['https://example.com/audio.mp3'] }),
              ),
            }),
            message_type: v.pipe(
              v.literal('audio'),
              v.description(
                'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
              ),
              v.metadata({ examples: ['audio'] }),
            ),
          }),
        ),
        ChannelOptionsMmsSchema,
      ]),
      v.intersect([
        VideoSchema,
        v.partial(
          v.object({
            message_type: v.pipe(
              v.literal('video'),
              v.description(
                'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
              ),
              v.metadata({ examples: ['video'] }),
            ),
            video: v.object({
              caption: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('Additional text to accompany the video file.'),
                  v.metadata({ examples: ['Additional text to accompany the video file.'] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('The URL of the video attachment.\n'),
                v.metadata({ examples: ['https://example.com/video.mp4'] }),
              ),
            }),
          }),
        ),
        ChannelOptionsMmsSchema,
      ]),
    ]),
    v.union([
      v.intersect([
        TextSchema,
        v.partial(
          v.object({
            text: v.pipe(
              v.any(),
              v.description(
                'The text of message to send; limited to 4096 characters, including unicode.\n',
              ),
            ),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        LocationSchema,
        v.partial(
          v.object({
            text: v.pipe(v.any(), v.description('The location to be sent in the message.\n')),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        ImageSchema,
        v.partial(
          v.object({
            image: v.object({
              caption: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
                  v.description('Additional text to accompany the image.'),
                  v.metadata({ examples: ['Additional text to accompany the image.'] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                ),
                v.metadata({ examples: ['https://example.com/image.jpg'] }),
              ),
            }),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        AudioSchema,
        v.partial(
          v.object({
            audio: v.object({
              url: v.pipe(
                v.any(),
                v.description(
                  'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                ),
              ),
            }),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        VideoSchema,
        v.partial(
          v.object({
            video: v.object({
              caption: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Additional text to accompany the file.'),
                  v.metadata({ examples: ['Additional text.'] }),
                ),
              ),
              url: v.pipe(
                v.any(),
                v.description(
                  'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                ),
              ),
            }),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        FileSchema,
        v.partial(
          v.object({
            file: v.object({
              caption: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Additional text to accompany the file.'),
                  v.metadata({ examples: ['Additional text.'] }),
                ),
              ),
              url: v.pipe(
                v.any(),
                v.description(
                  'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                ),
              ),
            }),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ]),
      v.intersect([
        v.any(),
        TemplateSchema,
        ChannelOptionsWhatsappSchema,
        v.partial(
          v.object({
            whatsapp: v.object({
              locale: v.pipe(
                v.string(),
                v.description(
                  'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                ),
                v.metadata({ examples: ['en_US'] }),
              ),
              policy: v.optional(
                v.pipe(
                  v.literal('deterministic'),
                  v.description(
                    'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                  ),
                  v.metadata({ examples: ['deterministic'] }),
                ),
              ),
            }),
          }),
        ),
      ]),
      v.intersect([v.any(), CustomSchema, ChannelOptionsWhatsappSchema]),
    ]),
    v.union([
      v.intersect([
        TextSchema,
        v.partial(
          v.object({
            text: v.pipe(
              v.any(),
              v.description(
                'The text of message to send; limited to 640 characters, including unicode.\n',
              ),
            ),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ]),
      v.intersect([
        ImageSchema,
        v.partial(
          v.object({
            image: v.partial(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                  ),
                  v.metadata({ examples: ['https://example.com/image.jpg'] }),
                ),
              }),
            ),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ]),
      v.intersect([
        AudioSchema,
        v.partial(
          v.object({
            audio: v.partial(
              v.object({
                url: v.pipe(
                  v.any(),
                  v.description('The URL of the audio attachment.\n\nOnly supports `.mp3` files\n'),
                ),
              }),
            ),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ]),
      v.intersect([
        VideoSchema,
        v.partial(
          v.object({
            video: v.partial(
              v.object({
                url: v.pipe(
                  v.any(),
                  v.description(
                    'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ]),
      v.intersect([
        FileSchema,
        v.partial(
          v.object({
            file: v.partial(
              v.object({
                url: v.pipe(
                  v.any(),
                  v.description(
                    'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ]),
    ]),
    v.union([
      v.intersect([
        TextSchema,
        v.partial(
          v.object({
            text: v.pipe(
              v.any(),
              v.description(
                'The text of message to send; limited to 1000 characters, including unicode.\n',
              ),
            ),
          }),
        ),
        ChannelOptionsViberWithButtonSchema,
      ]),
      v.intersect([
        ImageSchema,
        v.partial(
          v.object({
            image: v.partial(
              v.object({
                caption: v.pipe(
                  v.string(),
                  v.description(
                    'A caption to accompany the image. Required if the message includes an action button.',
                  ),
                  v.metadata({ examples: ['Check out this new promotion'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                  ),
                  v.metadata({ examples: ['https://example.com/image.jpg'] }),
                ),
              }),
            ),
          }),
        ),
        ChannelOptionsViberWithButtonSchema,
      ]),
      v.intersect([
        VideoSchema,
        v.partial(
          v.object({
            video: v.pipe(
              v.looseObject({
                caption: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Text caption to accompany message.'),
                    v.metadata({ examples: ['Check out this new video'] }),
                  ),
                ),
                thumb_url: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1000)),
                  v.description('URL to an image file for a thumbnail preview of the video.'),
                  v.metadata({ examples: ['https://example.com/file1.jpg'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('The URL of the video attachment.'),
                  v.metadata({ examples: ['https://example.com/image.jpg'] }),
                ),
              }),
              v.check((input) => ['duration', 'file_size'].every((key) => key in input)),
            ),
          }),
        ),
        ChannelOptionsViberVideoSchema,
      ]),
      v.intersect([
        FileSchema,
        v.partial(
          v.object({
            file: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(25)),
                    v.description('The name and extension of the file.'),
                    v.metadata({ examples: ['example.pdf'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                    ),
                    v.metadata({ examples: ['https://example.com/files/'] }),
                  ),
                }),
              ),
              v.description(
                'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
              ),
            ),
          }),
        ),
        ChannelOptionsViberSchema,
      ]),
    ]),
  ]),
  response: v.union([
    v.pipe(v.partial(v.object({ message_uuid: MessageUuidSchema })), v.description('SMS')),
    v.pipe(v.partial(v.object({ message_uuid: MessageUuidSchema })), v.description('MMS')),
    v.pipe(v.partial(v.object({ message_uuid: MessageUuidSchema })), v.description('WhatsApp')),
    v.pipe(v.partial(v.object({ message_uuid: MessageUuidSchema })), v.description('Messenger')),
    v.pipe(v.partial(v.object({ message_uuid: MessageUuidSchema })), v.description('Viber')),
  ]),
})
