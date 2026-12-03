import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, SuggestResponseSchema } from '../components'

export const suggestHandler = new Hono().post(
  '/suggest',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(SuggestResponseSchema)) } },
        description: 'Success',
      },
      '403': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) } },
        description: 'Not authorized',
      },
    },
    summary: 'Submit a suggestion to improve a translation',
    tags: ['feedback'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['es'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
