import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      family: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
      maxLevel: z
        .string()
        .meta({ examples: ['{max_number_of_levels}'] })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'ocp-apim-subscription-key': z
        .string()
        .meta({ examples: ['{{apiKey}}'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
