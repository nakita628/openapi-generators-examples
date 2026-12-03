import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DetectionsSchema, ErrorResponseSchema, ErrorSlowDownSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(DetectionsSchema)) } },
        description: 'Detections',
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
        description: 'Detection error',
      },
    },
    summary: 'Detect the language of a single text',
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
