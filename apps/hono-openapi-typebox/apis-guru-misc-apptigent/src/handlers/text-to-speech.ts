import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InputTextToSpeechSchema, OutputStringSchema } from '../components'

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

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  describeRoute({
    description: 'Convert text to an audio file using AI-driven speech synthesis.',
    operationId: 'TextToSpeech',
    responses: {
      '200': {
        content: { 'audio/mp3': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'OK',
      },
      '400': {
        content: { 'audio/mp3': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Text to Speech',
    tags: ['Text'],
  }),
  validator('json', toStandardSchemaV1(InputTextToSpeechSchema)),
  (c) => { throw new Error('Not implemented') },
)
