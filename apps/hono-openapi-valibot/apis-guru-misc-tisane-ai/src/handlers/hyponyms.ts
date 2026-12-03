import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
        maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
      }),
    ),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
