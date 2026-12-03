import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeySchema,
  ApiSecretSchema,
  RequestErrorResponseSchema,
  RequestResponseSchema,
} from '../components'

export const psd2Handler = new Hono().post(
  '/psd2/:format',
  describeRoute({
    description:
      'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
    operationId: 'verifyRequestWithPSD2',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([RequestResponseSchema, RequestErrorResponseSchema]),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'PSD2 (Payment Services Directive 2) Request',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({
            description: 'The decimal amount of the payment to be confirmed, in Euros',
            jsonSchemaExamples: ['48.00'],
          }),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        code_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([4, 6])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
          .annotate({
            description: 'The length of the verification code.',
            jsonSchemaExamples: [6],
          }),
        country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
            jsonSchemaExamples: ['GB'],
          }),
        ),
        lg: Schema.Literals([
          'en-gb',
          'bg-bg',
          'cs-cz',
          'da-dk',
          'de-de',
          'ee-et',
          'el-gr',
          'es-es',
          'fi-fi',
          'fr-fr',
          'ga-ie',
          'hu-hu',
          'it-it',
          'lv-lv',
          'lt-lt',
          'mt-mt',
          'nl-nl',
          'pl-pl',
          'sk-sk',
          'sl-si',
          'sv-se',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('en-gb')))
          .annotate({
            description:
              'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
            jsonSchemaExamples: ['es-es'],
          }),
        next_event_wait: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(900))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
          .annotate({
            description:
              'Specifies the wait time in seconds between attempts to deliver the verification code.',
            jsonSchemaExamples: [120],
          }),
        number: Schema.String.annotate({
          description:
            'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
          jsonSchemaExamples: ['447700900000'],
        }),
        payee: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 18, {
            expected: 'a string of at most 18 characters',
          }),
        ).annotate({
          description:
            'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
          jsonSchemaExamples: ['Acme Inc'],
        }),
        pin_expiry: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(3600),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
          .annotate({
            description:
              'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
            jsonSchemaExamples: [240],
          }),
        workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({
            description:
              'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
            jsonSchemaExamples: [4],
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
