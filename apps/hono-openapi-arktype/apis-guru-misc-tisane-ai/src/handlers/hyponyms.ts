import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('query', type({ 'family?': 'string', 'maxLevel?': 'string' })),
  validator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
