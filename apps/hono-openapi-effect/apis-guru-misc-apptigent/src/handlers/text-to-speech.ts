import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputTextToSpeechSchema, OutputStringSchema } from '../components'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  describeRoute({
    description: 'Convert text to an audio file using AI-driven speech synthesis.',
    operationId: 'TextToSpeech',
    responses: {
      '200': {
        content: {
          'audio/mp3': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'audio/mp3': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - Text to Speech',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputTextToSpeechSchema)),
  (c) => { throw new Error('Not implemented') },
)
