import { t, type UnwrapSchema } from 'elysia'
import {
  InlineKeyboardMarkupSchema,
  LabeledPriceSchema,
  MessageSchema,
} from '../../components/schemas'

export const SendinvoiceModel = {
  postSendInvoiceBody: t.Object({
    allow_sending_without_reply: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    chat_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier for the target private chat',
    }),
    currency: t.String({
      description:
        'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
    }),
    description: t.String({ description: 'Product description, 1-255 characters' }),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    is_flexible: t.Optional(
      t.Boolean({ description: 'Pass *True*, if the final price depends on the shipping method' }),
    ),
    need_email: t.Optional(
      t.Boolean({
        description: "Pass *True*, if you require the user's email address to complete the order",
      }),
    ),
    need_name: t.Optional(
      t.Boolean({
        description: "Pass *True*, if you require the user's full name to complete the order",
      }),
    ),
    need_phone_number: t.Optional(
      t.Boolean({
        description: "Pass *True*, if you require the user's phone number to complete the order",
      }),
    ),
    need_shipping_address: t.Optional(
      t.Boolean({
        description:
          "Pass *True*, if you require the user's shipping address to complete the order",
      }),
    ),
    payload: t.String({
      description:
        'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
    }),
    photo_height: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Photo height' })),
    photo_size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Photo size' })),
    photo_url: t.Optional(
      t.String({
        description:
          'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
      }),
    ),
    photo_width: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Photo width' })),
    prices: t.Array(LabeledPriceSchema, {
      description:
        'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
    }),
    provider_data: t.Optional(
      t.String({
        description:
          'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
      }),
    ),
    provider_token: t.String({
      description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
    }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the message is a reply, ID of the original message',
      }),
    ),
    send_email_to_provider: t.Optional(
      t.Boolean({ description: "Pass *True*, if user's email address should be sent to provider" }),
    ),
    send_phone_number_to_provider: t.Optional(
      t.Boolean({ description: "Pass *True*, if user's phone number should be sent to provider" }),
    ),
    start_parameter: t.String({
      description:
        'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
    }),
    title: t.String({ description: 'Product name, 1-32 characters' }),
  }),
  postSendInvoiceResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendinvoiceModel = {
  [k in keyof typeof SendinvoiceModel]: UnwrapSchema<(typeof SendinvoiceModel)[k]>
}
