import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const badWordsHandler = new Hono().get(
  '/badWords',
  describeRoute({
    description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
    externalDocs: {
      description: 'Greip API - Profanity Detection',
      url: 'https://docs.greip.io/methods/profanity-detection',
    },
    responses: {
      '200': { description: 'OK' },
      '400': { description: 'Bad Request' },
      '500': { description: 'Internal Server Error' },
    },
  }),
  validator(
    'query',
    type({
      key: 'string',
      text: 'string',
      'listBadWords?': 'string',
      'scoreOnly?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
