import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  JsonSuccessBaseSchema,
  SavedSnippetSchema,
} from '../../components/schemas'

export const SavedSnippetsModel = {
  getSavedSnippetsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        saved_snippets: t.Optional(
          t.Array(SavedSnippetSchema, {
            description:
              "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          saved_snippets: [
            {
              id: 1,
              title: 'Example',
              content: 'Welcome to the organization.',
              date_created: 1681662420,
            },
          ],
        },
      },
    ),
  ]),
  createSavedSnippetBody: t.Object({
    title: t.String({ example: 'Example title', description: 'The title of the saved snippet.\n' }),
    content: t.String({
      example: 'Welcome to the organization.',
      description:
        'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
    }),
  }),
  createSavedSnippetResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        saved_snippet_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The unique ID of the saved snippet created.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { result: 'success', msg: '', saved_snippet_id: 1 } },
    ),
  ]),
  createSavedSnippetResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  deleteSavedSnippetParams: t.Object({
    saved_snippet_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteSavedSnippetResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
  editSavedSnippetParams: t.Object({ saved_snippet_id: t.Integer({ maximum: 9007199254740991 }) }),
  editSavedSnippetBody: t.Object({
    title: t.Optional(
      t.String({ example: 'Welcome message', description: 'The title of the saved snippet.\n' }),
    ),
    content: t.Optional(
      t.String({
        example: 'Welcome to the organization.',
        description:
          'The content of the saved snippet in the original [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
      }),
    ),
  }),
  editSavedSnippetResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type SavedSnippetsModel = {
  [k in keyof typeof SavedSnippetsModel]: UnwrapSchema<(typeof SavedSnippetsModel)[k]>
}
