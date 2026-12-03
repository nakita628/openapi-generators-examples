import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const badWordsHandler = new Hono().get(
  '/badWords',
  tbValidator(
    'query',
    Type.Object({
      key: Type.String({
        examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        externalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      text: Type.String({ examples: ['This is a sample text without profanity!'] }),
      listBadWords: Type.Optional(Type.String({ examples: ['no'] })),
      scoreOnly: Type.Optional(Type.String({ examples: ['no'] })),
      format: Type.Optional(
        Type.String({
          examples: ['JSON'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
