import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InputTextToSpeechSchema, OutputStringSchema } from '../components'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  describeRoute({
    description: 'Convert text to an audio file using AI-driven speech synthesis.',
    operationId: 'TextToSpeech',
    responses: {
      '200': { content: { 'audio/mp3': { schema: resolver(v.file()) } }, description: 'OK' },
      '400': {
        content: { 'audio/mp3': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Text to Speech',
    tags: ['Text'],
  }),
  validator('json', InputTextToSpeechSchema),
  (c) => { throw new Error('Not implemented') },
)
