import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const savedSnippetsHandler = new Hono()
  .get('/saved_snippets', (c) => { throw new Error('Not implemented') })
  .post(
    '/saved_snippets',
    tbValidator(
      'form',
      Type.Object({
        title: Type.String({
          description: 'The title of the saved snippet.\n',
          examples: ['Example title'],
        }),
        content: Type.String({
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
    tbValidator(
      'param',
      Type.Object({
        saved_snippet_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/saved_snippets/:saved_snippet_id',
    tbValidator(
      'param',
      Type.Object({
        saved_snippet_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        title: Type.Optional(
          Type.String({
            description: 'The title of the saved snippet.\n',
            examples: ['Welcome message'],
          }),
        ),
        content: Type.Optional(
          Type.String({
            description:
              'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
            examples: ['Welcome to the organization.'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
