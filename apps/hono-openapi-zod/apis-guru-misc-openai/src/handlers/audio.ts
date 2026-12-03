import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

export const audioHandler = new Hono()
  .post(
    '/audio/transcriptions',
    describeRoute({
      operationId: 'createTranscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateTranscriptionResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Transcribes audio into the input language.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      z.strictObject({
        file: z
          .file()
          .meta({
            description:
              'The audio file to transcribe, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
          }),
        language: z
          .string()
          .meta({
            description:
              'The language of the input audio. Supplying the input language in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format will improve accuracy and latency.\n',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
          }),
        prompt: z
          .string()
          .meta({
            description:
              "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should match the audio language.\n",
          })
          .exactOptional(),
        response_format: z
          .string()
          .default('json')
          .meta({
            description:
              'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
          })
          .exactOptional(),
        temperature: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({
            description:
              'The sampling temperature, between 0 and 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. If set to 0, the model will use [log probability](https://en.wikipedia.org/wiki/Log_probability) to automatically increase the temperature until certain thresholds are hit.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audio/translations',
    describeRoute({
      operationId: 'createTranslation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateTranslationResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Translates audio into into English.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      z.strictObject({
        file: z
          .file()
          .meta({
            description:
              'The audio file to translate, in one of these formats: mp3, mp4, mpeg, mpga, m4a, wav, or webm.\n',
          }),
        model: z
          .string()
          .meta({
            description: 'ID of the model to use. Only `whisper-1` is currently available.\n',
          }),
        prompt: z
          .string()
          .meta({
            description:
              "An optional text to guide the model's style or continue a previous audio segment. The [prompt](/docs/guides/speech-to-text/prompting) should be in English.\n",
          })
          .exactOptional(),
        response_format: z
          .string()
          .default('json')
          .meta({
            description:
              'The format of the transcript output, in one of these options: json, text, srt, verbose_json, or vtt.\n',
          })
          .exactOptional(),
        temperature: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({
            description:
              'The sampling temperature, between 0 and 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. If set to 0, the model will use [log probability](https://en.wikipedia.org/wiki/Log_probability) to automatically increase the temperature until certain thresholds are hit.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
