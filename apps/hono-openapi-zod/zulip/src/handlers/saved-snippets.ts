import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SavedSnippetSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const savedSnippetsHandler = new Hono()
  .get(
    '/saved_snippets',
    describeRoute({
      operationId: 'get-saved-snippets',
      tags: ['drafts'],
      summary: 'Get all saved snippets',
      description:
        'Fetch all the saved snippets for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      saved_snippets: z
                        .array(SavedSnippetSchema)
                        .meta({
                          description:
                            "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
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
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saved_snippets',
    describeRoute({
      operationId: 'create-saved-snippet',
      tags: ['drafts'],
      summary: 'Create a saved snippet',
      description:
        'Create a new saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      saved_snippet_id: z
                        .int()
                        .meta({ description: 'The unique ID of the saved snippet created.\n' })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ result: 'success', msg: '', saved_snippet_id: 1 }] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when either title or content is\nempty:\n',
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Title cannot be empty.', result: 'error' },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'delete-saved-snippet',
      tags: ['drafts'],
      summary: 'Delete a saved snippet',
      description:
        'Delete a saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when no saved snippet exists\nwith the provided ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Saved snippet does not exist.',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'edit-saved-snippet',
      tags: ['drafts'],
      summary: 'Edit a saved snippet',
      description:
        'Edit a saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when no saved snippet exists\nwith the provided ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Saved snippet does not exist.',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        saved_snippet_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
