import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, ErrorSlowDownSchema, TranslateFileSchema } from '../components'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TranslateFileSchema)) } },
        description: 'Translated file',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Invalid request',
      },
      '403': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Banned',
      },
      '429': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSlowDownSchema)) } },
        description: 'Slow down',
      },
      '500': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Translation error',
      },
    },
    summary: 'Translate file from a language to another',
    tags: ['translate'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.String.annotate({ jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
