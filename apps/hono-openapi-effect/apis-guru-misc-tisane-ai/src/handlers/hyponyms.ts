import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const hyponymsHandler = new Hono().get(
  '/hyponyms',
  describeRoute({
    description:
      'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
    operationId: 'listHyponyms',
    responses: {
      '200': {
        content: { 'text/plain': { examples: { response: { value: '' } } } },
        description: 'response',
      },
    },
    summary: 'List hyponyms',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
        maxLevel: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{max_number_of_levels}'] }),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocp-apim-subscription-key': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
