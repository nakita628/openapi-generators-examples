import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(v.object({ 'x-rapidapi-key': v.pipe(v.string(), v.metadata({ examples: [''] })) })),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        lang_code: v.pipe(v.string(), v.metadata({ examples: ['ru'] })),
        text: v.pipe(v.string(), v.metadata({ examples: ['Добрый вее!'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
