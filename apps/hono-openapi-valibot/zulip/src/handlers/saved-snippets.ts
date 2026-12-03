import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        saved_snippets: v.pipe(
                          v.array(SavedSnippetSchema),
                          v.description(
                            "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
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
                ]),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        saved_snippet_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The unique ID of the saved snippet created.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ result: 'success', msg: '', saved_snippet_id: 1 }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when either title or content is\nempty:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Title cannot be empty.', result: 'error' },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no saved snippet exists\nwith the provided ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Saved snippet does not exist.',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no saved snippet exists\nwith the provided ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Saved snippet does not exist.',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator(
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
