import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const checkSpellingHandler = new Hono().post(
  '/check_spelling',
  describeRoute({
    description: 'Check Spelling (Russian)',
    operationId: 'checkSpellingRussian',
    responses: { '200': { description: '' } },
    summary: 'Check Spelling (Russian)',
  }),
  validator('header', type({ 'x-rapidapi-key?': 'string' })),
  validator('json', type({ 'lang_code?': 'string', 'text?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
