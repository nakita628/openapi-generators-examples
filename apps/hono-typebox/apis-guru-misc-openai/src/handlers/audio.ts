import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const audioHandler = new Hono()
  .post(
    '/audio/transcriptions',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audio/translations',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
