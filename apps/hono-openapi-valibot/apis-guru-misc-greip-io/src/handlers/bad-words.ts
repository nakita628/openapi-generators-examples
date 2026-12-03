import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      key: v.pipe(
        v.string(),
        v.metadata({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      ),
      text: v.pipe(
        v.string(),
        v.metadata({ examples: ['This is a sample text without profanity!'] }),
      ),
      listBadWords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['no'] }))),
      scoreOnly: v.optional(v.pipe(v.string(), v.metadata({ examples: ['no'] }))),
      format: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['JSON'],
            externalDocs: {
              description: 'Greip API - Response Format',
              url: 'https://docs.greip.io/options/response-format',
            },
          }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
