import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'attributes?': type({
                    'can_edit?': type('boolean').describe(
                      'Whether or not the current user has permission to edit this comment',
                    ),
                    'content?': type('string').describe('The content of the comment.'),
                    'date_created?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The time at which the comment was created, as an iso8601 formatted timestamp.',
                    ),
                    'date_modified?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                    ),
                    'deleted?': type('boolean').describe('Whether or not the comment is deleted.'),
                    'has_children?': type('boolean').describe(
                      'Whether or not the comment has replies.',
                    ),
                    'has_report?': type('boolean').describe(
                      'Whether or not the comment the current user reported this as spam.',
                    ),
                    'is_abuse?': type('boolean').describe(
                      'Whether or not the comment is flagged or confirmed spam.',
                    ),
                    'is_ham?': type('boolean').describe(
                      'Whether or not an admin checked the legitimacy of this comment.',
                    ),
                    'modified?': type('boolean').describe(
                      'Whether or not the comment has been edited.',
                    ),
                    'page?': type('string').describe(
                      'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                    ),
                  }).describe('The properties of the comment entity.'),
                  id: type('string').describe('The identifier of the comment entity.'),
                  'links?': type({
                    'self?': type('string.url').describe(
                      'A link to the detail page for the comment.',
                    ),
                  }).describe('URLs to alternative representations of the comment entity.'),
                  'relationships?': type({
                    'node?': type('string.url').describe(
                      'A relationship to the node the comment is on.',
                    ),
                    'replies?': type('string.url').describe(
                      'A relationship to the replies to the comment.',
                    ),
                    'reports?': type('string.url').describe(
                      'A relationship to the reports connected to the comment.',
                    ),
                    'target?': type('string.url').describe(
                      'A relationship to the target of the comment.',
                    ),
                    'user?': type('string.url').describe(
                      'A relationship to the user who created the comment.',
                    ),
                  }).describe(
                    'URLs to other entities or entity collections that have a relationship to the comment entity.',
                  ),
                  'type?': type('string').describe(
                    'The type identifier of the comment entity (`comments`).',
                  ),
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
    validator('param', type({ comment_id: 'string' })),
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
    validator('param', type({ comment_id: 'string' })),
    validator('json', type({})),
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
    validator('param', type({ comment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
