import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OutputStringSchema } from '../components'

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

export const speechToTextHandler = new Hono().post(
  '/SpeechToText',
  describeRoute({
    description: 'Convert audio file to text (10MB limit)',
    operationId: 'SpeechToText',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - Speech to Text',
    tags: ['Text'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.String({ description: 'Source audio file (WAV, MP3, AAC, M4A)' }),
        language: Type.Optional(
          Type.Union(
            [
              Type.Literal('Arabic (Bahrain)'),
              Type.Literal('Arabic (Egypt)'),
              Type.Literal('Arabic (Iraq)'),
              Type.Literal('Arabic (Jordan)'),
              Type.Literal('Arabic (Kuwait)'),
              Type.Literal('Arabic (Lebanon)'),
              Type.Literal('Arabic (Oman)'),
              Type.Literal('Arabic (Qatar)'),
              Type.Literal('Arabic (Saudi Arabia)'),
              Type.Literal('Arabic (Syria)'),
              Type.Literal('Arabic (United Arab Emirates)'),
              Type.Literal('Bulgarian (Bulgaria)'),
              Type.Literal('Catalan (Spain)'),
              Type.Literal('Chinese (Cantonese, Traditional)'),
              Type.Literal('Chinese (Mandarin, Simplified)'),
              Type.Literal('Chinese (Taiwanese Mandarin)'),
              Type.Literal('Croatian (Croatia)'),
              Type.Literal('Czech (Czech Republic)'),
              Type.Literal('Danish (Denmark)'),
              Type.Literal('Dutch (Netherlands)'),
              Type.Literal('English (Australia)'),
              Type.Literal('English (Canada)'),
              Type.Literal('English (Hong Kong)'),
              Type.Literal('English (India)'),
              Type.Literal('English (Ireland)'),
              Type.Literal('English (New Zealand)'),
              Type.Literal('English (Philippines)'),
              Type.Literal('English (Singapore)'),
              Type.Literal('English (South Africa)'),
              Type.Literal('English (United Kingdom)'),
              Type.Literal('English (United States)'),
              Type.Literal('Estonian(Estonia)'),
              Type.Literal('Finnish (Finland)'),
              Type.Literal('French (Canada)'),
              Type.Literal('French (France)'),
              Type.Literal('German (Germany)'),
              Type.Literal('Greek (Greece)'),
              Type.Literal('Gujarati (Indian)'),
              Type.Literal('Hindi (India)'),
              Type.Literal('Hungarian (Hungary)'),
              Type.Literal('Irish(Ireland)'),
              Type.Literal('Italian (Italy)'),
              Type.Literal('Japanese (Japan)'),
              Type.Literal('Korean (Korea)'),
              Type.Literal('Latvian (Latvia)'),
              Type.Literal('Lithuanian (Lithuania)'),
              Type.Literal('Maltese(Malta)'),
              Type.Literal('Marathi (India)'),
              Type.Literal('Norwegian (Norway)'),
              Type.Literal('Polish (Poland)'),
              Type.Literal('Portuguese (Brazil)'),
              Type.Literal('Portuguese (Portugal)'),
              Type.Literal('Romanian (Romania)'),
              Type.Literal('Russian (Russia)'),
              Type.Literal('Slovak (Slovakia)'),
              Type.Literal('Slovenian (Slovenia)'),
              Type.Literal('Spanish (Argentina)'),
              Type.Literal('Spanish (Bolivia)'),
              Type.Literal('Spanish (Chile)'),
              Type.Literal('Spanish (Colombia)'),
              Type.Literal('Spanish (Costa Rica)'),
              Type.Literal('Spanish (Cuba)'),
              Type.Literal('Spanish (Dominican Republic)'),
              Type.Literal('Spanish (Ecuador)'),
              Type.Literal('Spanish (El Salvador)'),
              Type.Literal('Spanish (Guatemala)'),
              Type.Literal('Spanish (Honduras)'),
              Type.Literal('Spanish (Mexico)'),
              Type.Literal('Spanish (Nicaragua)'),
              Type.Literal('Spanish (Panama)'),
              Type.Literal('Spanish (Paraguay)'),
              Type.Literal('Spanish (Peru)'),
              Type.Literal('Spanish (Puerto Rico)'),
              Type.Literal('Spanish (Spain)'),
              Type.Literal('Spanish (Uruguay)'),
              Type.Literal('Spanish (USA)'),
              Type.Literal('Spanish (Venezuela)'),
              Type.Literal('Swedish (Sweden)'),
              Type.Literal('Tamil (India)'),
              Type.Literal('Telugu (India)'),
              Type.Literal('Thai (Thailand)'),
              Type.Literal('Turkish (Turkey)'),
            ],
            { description: 'Language of audio input', default: 'English (United States)' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
