import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

export const audioHandler = new Hono()
  .post(
    '/audio/transcriptions',
    describeRoute({
      operationId: 'createTranscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTranscriptionResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Transcribes audio into the input language.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            file: Schema.instanceOf(File).annotate({
              description:
                'The audio file to transcribe, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
            }),
            language: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The language of the input audio. Supplying the input language in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format will improve accuracy and latency.\n',
              }),
            ),
            model: Schema.String.annotate({
              description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
            }),
            prompt: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should match the audio language.\n",
              }),
            ),
            response_format: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('json')),
            ).annotate({
              description:
                'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
            }),
            temperature: Schema.String.check(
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
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  'The sampling temperature, between 0 and 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. If set to 0, the model will use [log probability](https://en.wikipedia.org/wiki/Log_probability) to automatically increase the temperature until certain thresholds are hit.\n',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['file', 'language', 'model', 'prompt', 'response_format', 'temperature'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audio/translations',
    describeRoute({
      operationId: 'createTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTranslationResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Translates audio into into English.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            file: Schema.instanceOf(File).annotate({
              description:
                'The audio file to translate, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
            }),
            model: Schema.String.annotate({
              description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
            }),
            prompt: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should be in English.\n",
              }),
            ),
            response_format: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('json')),
            ).annotate({
              description:
                'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
            }),
            temperature: Schema.String.check(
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
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
              .annotate({
                description:
                  'The sampling temperature, between 0 and 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. If set to 0, the model will use [log probability](https://en.wikipedia.org/wiki/Log_probability) to automatically increase the temperature until certain thresholds are hit.\n',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['file', 'model', 'prompt', 'response_format', 'temperature'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
