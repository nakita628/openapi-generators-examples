import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const badWordsHandler = new Hono().get(
  '/badWords',
  sValidator(
    'query',
    z.object({
      key: z
        .string()
        .meta({
          examples: ['2517bc4fc3f790e8f09bc808bb63b899'],
          externalDocs: {
            description: 'Greip API - Authentication',
            url: 'https://docs.greip.io/get-started/authentication',
          },
        }),
      text: z.string().meta({ examples: ['This is a sample text without profanity!'] }),
      listBadWords: z
        .string()
        .meta({ examples: ['no'] })
        .exactOptional(),
      scoreOnly: z
        .string()
        .meta({ examples: ['no'] })
        .exactOptional(),
      format: z
        .string()
        .meta({
          examples: ['JSON'],
          externalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
