import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AudioSchema,
  CustomSchema,
  ErrorChannelSchema,
  ErrorChannelParamsSchema,
  ErrorClientReferenceSchema,
  ErrorInternalSchema,
  ErrorInvalidJsonSchema,
  ErrorMessageParamsSchema,
  ErrorMessageTypeSchema,
  ErrorPaymentRequiredSchema,
  ErrorRecipientSchema,
  ErrorSenderSchema,
  ErrorThrottledSchema,
  ErrorUnauthorizedInvalidApplicationSchema,
  ErrorUnauthorizedMissingCredentialsSchema,
  FileSchema,
  ImageSchema,
  LocationSchema,
  MessageUuidSchema,
  TemplateSchema,
  TextSchema,
  VideoSchema,
  ChannelOptionsMessengerSchema,
  ChannelOptionsMmsSchema,
  ChannelOptionsSmsSchema,
  ChannelOptionsViberSchema,
  ChannelOptionsViberVideoSchema,
  ChannelOptionsViberWithButtonSchema,
  ChannelOptionsWhatsappSchema,
  VCardSchema,
} from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description: 'Send a Message',
    operationId: 'SendMessage',
    responses: {
      '202': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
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
            ),
          },
        },
        description: 'Accepted.',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  ErrorUnauthorizedMissingCredentialsSchema,
                  ErrorUnauthorizedInvalidApplicationSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Authentication failure',
      },
      '402': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorPaymentRequiredSchema)),
          },
        },
        description: 'Payment Required',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  ErrorInvalidJsonSchema,
                  ErrorChannelSchema,
                  ErrorChannelParamsSchema,
                  ErrorSenderSchema,
                  ErrorRecipientSchema,
                  ErrorMessageTypeSchema,
                  ErrorMessageParamsSchema,
                  ErrorClientReferenceSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Too Many Requests',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorInternalSchema)) },
        },
        description: 'Internal error',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Send a message to the given channel.',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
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
                Schema.Unknown.annotate({
                  description: 'The location to be sent in the message.\n',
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
                      description:
                        'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
