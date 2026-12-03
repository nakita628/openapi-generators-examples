import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, ErrorXmlSchema, SMSSchema, SMSXmlSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description: 'Send an outbound SMS from your Vonage account',
    operationId: 'send-an-sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Union([SMSSchema, ErrorSchema]))),
          },
          'text/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Union([SMSXmlSchema, ErrorXmlSchema])),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Send an SMS',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['json', 'xml'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('json')))
          .annotate({ jsonSchemaExamples: ['json'] }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'account-ref': Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
            jsonSchemaExamples: ['customer1234'],
          }),
        ),
        api_key: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 8, {
            expected: 'a string of 8 characters',
          }),
        ).annotate({ description: 'Your API key', jsonSchemaExamples: ['abcd1234'] }),
        api_secret: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'Your API secret. Required unless `sig` is provided',
            jsonSchemaExamples: ['abcdef0123456789'],
          }),
        ),
        body: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
            jsonSchemaExamples: ['0011223344556677'],
          }),
        ),
        callback: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
            jsonSchemaExamples: ['https://example.com/sms-dlr'],
          }),
        ),
        'client-ref': Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: You can optionally include your own reference of up to 100 characters.',
            jsonSchemaExamples: ['my-personal-reference'],
          }),
        ),
        'content-id': Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
            jsonSchemaExamples: ['1107457532145798767'],
          }),
        ),
        'entity-id': Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
            jsonSchemaExamples: ['1101456324675322134'],
          }),
        ),
        from: Schema.String.annotate({
          description:
            "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
          jsonSchemaExamples: ['AcmeInc'],
        }),
        'message-class': Schema.optionalKey(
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
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
            .annotate({ description: '**Advanced**: The Data Coding Scheme value of the message' }),
        ),
        'protocol-id': Schema.optionalKey(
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
            .annotate({
              description:
                '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
              jsonSchemaExamples: [127],
            }),
        ),
        sig: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 16, {
              expected: 'a string of at least 16 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ).annotate({
            description:
              'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
          }),
        ),
        'status-report-req': Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
            jsonSchemaExamples: [false],
          }),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
            jsonSchemaExamples: ['Hello World!'],
          }),
        ),
        to: Schema.String.check(
          Schema.isPattern(/\d{7,15}/),
          Schema.makeFilter((input) => [...input].length >= 7, {
            expected: 'a string of at least 7 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ).annotate({
          description:
            'The number that the message should be sent to. Numbers are specified in E.164 format.',
          jsonSchemaExamples: ['447700900000'],
        }),
        ttl: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isGreaterThanOrEqualTo(20000),
            Schema.isLessThanOrEqualTo(604800000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(259200000)))
          .annotate({
            description:
              '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
            jsonSchemaExamples: [900000],
          }),
        type: Schema.Literals(['text', 'binary', 'unicode'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('text')))
          .annotate({
            description: '**Advanced**: The format of the message body',
            jsonSchemaExamples: ['text'],
          }),
        udh: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
            jsonSchemaExamples: ['06050415811581'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
