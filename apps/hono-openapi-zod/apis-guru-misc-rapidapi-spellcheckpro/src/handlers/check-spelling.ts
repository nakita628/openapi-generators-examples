import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  describeRoute({
    description: 'Check Spelling (Russian)',
    operationId: 'checkSpellingRussian',
    responses: { '200': { description: '' } },
    summary: 'Check Spelling (Russian)',
  }),
  validator(
    'header',
    z.object({
      'x-rapidapi-key': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      lang_code: z
        .string()
        .meta({ examples: ['ru'] })
        .exactOptional(),
      text: z
        .string()
        .meta({ examples: ['Добрый вее!'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
