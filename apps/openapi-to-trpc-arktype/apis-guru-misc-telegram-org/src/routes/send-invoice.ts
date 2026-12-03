import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, LabeledPriceSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const sendInvoiceRouter = t.router({
  postSendInvoice: t.procedure
    .input(
      type({
        'allow_sending_without_reply?': type('boolean').describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
        chat_id: type('number.integer').describe('Unique identifier for the target private chat'),
        currency: type('string').describe(
          'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        ),
        description: type('string').describe('Product description, 1-255 characters'),
        'disable_notification?': type('boolean').describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
        'is_flexible?': type('boolean').describe(
          'Pass *True*, if the final price depends on the shipping method',
        ),
        'need_email?': type('boolean').describe(
          "Pass *True*, if you require the user's email address to complete the order",
        ),
        'need_name?': type('boolean').describe(
          "Pass *True*, if you require the user's full name to complete the order",
        ),
        'need_phone_number?': type('boolean').describe(
          "Pass *True*, if you require the user's phone number to complete the order",
        ),
        'need_shipping_address?': type('boolean').describe(
          "Pass *True*, if you require the user's shipping address to complete the order",
        ),
        payload: type('string').describe(
          'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        ),
        'photo_height?': type('number.integer').describe('Photo height'),
        'photo_size?': type('number.integer').describe('Photo size'),
        'photo_url?': type('string').describe(
          'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
        ),
        'photo_width?': type('number.integer').describe('Photo width'),
        prices: type(LabeledPriceSchema)
          .array()
          .describe(
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          ),
        'provider_data?': type('string').describe(
          'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
        ),
        provider_token: type('string').describe(
          'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
        'reply_to_message_id?': type('number.integer').describe(
          'If the message is a reply, ID of the original message',
        ),
        'send_email_to_provider?': type('boolean').describe(
          "Pass *True*, if user's email address should be sent to provider",
        ),
        'send_phone_number_to_provider?': type('boolean').describe(
          "Pass *True*, if user's phone number should be sent to provider",
        ),
        start_parameter: type('string').describe(
          'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        ),
        title: type('string').describe('Product name, 1-32 characters'),
      }),
    )
    .output(type({ ok: 'boolean', result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
