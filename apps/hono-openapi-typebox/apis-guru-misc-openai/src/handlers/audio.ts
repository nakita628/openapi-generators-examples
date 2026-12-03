import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const audioHandler = new Hono()
  .post(
    '/audio/transcriptions',
    describeRoute({
      operationId: 'createTranscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTranscriptionResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            file: Type.String({
              description:
                'The audio file to transcribe, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
            }),
            language: Type.Optional(
              Type.String({
                description:
                  'The language of the input audio. Supplying the input language in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format will improve accuracy and latency.\n',
              }),
            ),
            model: Type.String({
              description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
            }),
            prompt: Type.Optional(
              Type.String({
                description:
                  "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should match the audio language.\n",
              }),
            ),
            response_format: Type.Optional(
              Type.String({
                description:
                  'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
                default: 'json',
              }),
            ),
            temperature: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false },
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
              schema: resolver(toStandardSchemaV1(CreateTranslationResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            file: Type.String({
              description:
                'The audio file to translate, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
            }),
            model: Type.String({
              description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
            }),
            prompt: Type.Optional(
              Type.String({
                description:
                  "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should be in English.\n",
              }),
            ),
            response_format: Type.Optional(
              Type.String({
                description:
                  'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
                default: 'json',
              }),
            ),
            temperature: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
