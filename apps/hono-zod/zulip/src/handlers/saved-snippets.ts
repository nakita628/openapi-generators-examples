import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const savedSnippetsHandler = new Hono()
  .get('/saved_snippets', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_snippets',
    sValidator(
      'form',
      z.object({
        title: z
          .string()
          .meta({ description: 'The title of the saved snippet.\n', examples: ['Example title'] }),
        content: z
          .string()
          .meta({
            description:
              'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
            examples: ['Welcome to the organization.'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      z.object({
        saved_snippet_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    sValidator(
      'param',
      z.object({
        saved_snippet_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        title: z
          .string()
          .meta({ description: 'The title of the saved snippet.\n', examples: ['Welcome message'] })
          .exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
            examples: ['Welcome to the organization.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
