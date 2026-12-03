import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    attributes: z
                      .object({
                        can_edit: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the current user has permission to edit this comment',
                            readOnly: true,
                          })
                          .exactOptional(),
                        content: z
                          .string()
                          .meta({ description: 'The content of the comment.', readOnly: false })
                          .exactOptional(),
                        date_created: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the comment was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_modified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        deleted: z
                          .boolean()
                          .meta({
                            description: 'Whether or not the comment is deleted.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        has_children: z
                          .boolean()
                          .meta({
                            description: 'Whether or not the comment has replies.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        has_report: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the comment the current user reported this as spam.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        is_abuse: z
                          .boolean()
                          .meta({
                            description: 'Whether or not the comment is flagged or confirmed spam.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        is_ham: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not an admin checked the legitimacy of this comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        modified: z
                          .boolean()
                          .meta({
                            description: 'Whether or not the comment has been edited.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        page: z
                          .string()
                          .meta({
                            description:
                              'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the comment entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The identifier of the comment entity.',
                        readOnly: true,
                      }),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'URLs to alternative representations of the comment entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        node: z
                          .url()
                          .meta({
                            description: 'A relationship to the node the comment is on.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        replies: z
                          .url()
                          .meta({
                            description: 'A relationship to the replies to the comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        reports: z
                          .url()
                          .meta({
                            description: 'A relationship to the reports connected to the comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        target: z
                          .url()
                          .meta({
                            description: 'A relationship to the target of the comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        user: z
                          .url()
                          .meta({
                            description: 'A relationship to the user who created the comment.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the comment entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'The type identifier of the comment entity (`comments`).',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .meta({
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
    validator('param', z.object({ comment_id: z.string() })),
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
    validator('param', z.object({ comment_id: z.string() })),
    validator(
      'json',
      z
        .object({})
        .meta({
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
    validator('param', z.object({ comment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
