import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const savedSnippetsHandler = new Hono()
  .get('/saved_snippets', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_snippets',
    sValidator(
      'form',
      type({
        title: type('string').describe('The title of the saved snippet.\n'),
        content: type('string').describe(
          'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      type({
        saved_snippet_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      type({
        saved_snippet_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'title?': type('string').describe('The title of the saved snippet.\n'),
        'content?': type('string').describe(
          'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
