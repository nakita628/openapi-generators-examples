import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        brand: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 18, {
            expected: 'a string of at most 18 characters',
          }),
        ).annotate({
          description:
            'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
          jsonSchemaExamples: ['Acme Inc'],
        }),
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
          'ar-xa',
          'cs-cz',
          'cy-cy',
          'cy-gb',
          'da-dk',
          'de-de',
          'el-gr',
          'en-au',
          'en-gb',
          'en-in',
          'en-us',
          'es-es',
          'es-mx',
          'es-us',
          'fi-fi',
          'fil-ph',
          'fr-ca',
          'fr-fr',
          'hi-in',
          'hu-hu',
          'id-id',
          'is-is',
          'it-it',
          'ja-jp',
          'ko-kr',
          'nb-no',
          'nl-nl',
          'pl-pl',
          'pt-br',
          'pt-pt',
          'ro-ro',
          'ru-ru',
          'sv-se',
          'th-th',
          'tr-tr',
          'vi-vn',
          'yue-cn',
          'zh-cn',
          'zh-tw',
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('en-us')))
          .annotate({
            description:
              'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
            jsonSchemaExamples: ['en-us'],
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
        pin_code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
            jsonSchemaExamples: ['AKFG-3424'],
          }),
        ),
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
        sender_id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 11, {
            expected: 'a string of at most 11 characters',
          }),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('VERIFY')))
          .annotate({
            description:
              'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
            jsonSchemaExamples: ['ACME'],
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
