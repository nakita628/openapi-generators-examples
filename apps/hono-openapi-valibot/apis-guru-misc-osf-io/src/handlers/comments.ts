import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    describeRoute({
      description:
        'Retrieves the details of a comment\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested comment, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(
                  v.object({
                    attributes: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            can_edit: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the current user has permission to edit this comment',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            content: v.pipe(
                              v.string(),
                              v.description('The content of the comment.'),
                              v.metadata({ readOnly: false }),
                            ),
                            date_created: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the comment was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_modified: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            deleted: v.pipe(
                              v.boolean(),
                              v.description('Whether or not the comment is deleted.'),
                              v.metadata({ readOnly: true }),
                            ),
                            has_children: v.pipe(
                              v.boolean(),
                              v.description('Whether or not the comment has replies.'),
                              v.metadata({ readOnly: true }),
                            ),
                            has_report: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the comment the current user reported this as spam.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            is_abuse: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the comment is flagged or confirmed spam.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            is_ham: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not an admin checked the legitimacy of this comment.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            modified: v.pipe(
                              v.boolean(),
                              v.description('Whether or not the comment has been edited.'),
                              v.metadata({ readOnly: true }),
                            ),
                            page: v.pipe(
                              v.string(),
                              v.description(
                                'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the comment entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the comment entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the comment.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('URLs to alternative representations of the comment entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    relationships: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            node: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A relationship to the node the comment is on.'),
                              v.metadata({ readOnly: true }),
                            ),
                            replies: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A relationship to the replies to the comment.'),
                              v.metadata({ readOnly: true }),
                            ),
                            reports: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'A relationship to the reports connected to the comment.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            target: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A relationship to the target of the comment.'),
                              v.metadata({ readOnly: true }),
                            ),
                            user: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A relationship to the user who created the comment.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the comment entity.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                    ),
                    type: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The type identifier of the comment entity (`comments`).'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        data: {
                          attributes: { content: 'comment content' },
                          relationships: {
                            target: { data: { id: '{target_id}', type: '{target_type}' } },
                          },
                          type: 'comments',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        can_edit: true,
                        content: 'comments about things',
                        date_created: '2017-02-10T20:44:03.185000',
                        date_modified: '2017-02-10T20:44:03.193000',
                        deleted: false,
                        has_children: false,
                        has_report: false,
                        is_abuse: false,
                        is_ham: false,
                        modified: false,
                        page: 'node',
                      },
                      id: 'twpgrpv78d8s',
                      links: { self: 'https://api.osf.io/v2/comments/twpgrpv78d8s/' },
                      relationships: {
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/gvuew/', meta: {} },
                          },
                        },
                        replies: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/gvuew/comments/?filter%5Btarget%5D=twpgrpv78d8s',
                              meta: {},
                            },
                          },
                        },
                        reports: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/comments/twpgrpv78d8s/reports/',
                              meta: {},
                            },
                          },
                        },
                        target: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/gvuew/',
                              meta: { type: 'nodes' },
                            },
                          },
                        },
                        user: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/rnizy/', meta: {} },
                          },
                        },
                      },
                      type: 'comments',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id/',
    describeRoute({
      description:
        'Updates the specified comment by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated comment, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_put',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: {
                attributes: { content: 'changed comment content' },
                id: '{comment_id}',
                type: 'comments',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id/',
    describeRoute({
      description:
        'Deletes a comment. This action can be undone by setting deleted to False in a comment update request.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_delete',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete a comment',
      tags: ['Comments'],
    }),
    validator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
