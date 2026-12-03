import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const savedSnippetsHandler = new Hono()
  .get('/saved_snippets', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_snippets',
    sValidator(
      'form',
      v.object({
        title: v.pipe(
          v.string(),
          v.description('The title of the saved snippet.\n'),
          v.metadata({ examples: ['Example title'] }),
        ),
        content: v.pipe(
          v.string(),
          v.description(
            'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
          ),
          v.metadata({ examples: ['Welcome to the organization.'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      v.object({
        saved_snippet_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      v.object({
        saved_snippet_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description('The title of the saved snippet.\n'),
            v.metadata({ examples: ['Welcome message'] }),
          ),
          content: v.pipe(
            v.string(),
            v.description(
              'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
            ),
            v.metadata({ examples: ['Welcome to the organization.'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
