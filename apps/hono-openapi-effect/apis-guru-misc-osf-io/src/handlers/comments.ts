import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        can_edit: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not the current user has permission to edit this comment',
                            readOnly: true,
                          }),
                        ),
                        content: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The content of the comment.',
                            readOnly: false,
                          }),
                        ),
                        date_created: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The time at which the comment was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        ),
                        date_modified: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        ),
                        deleted: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether or not the comment is deleted.',
                            readOnly: true,
                          }),
                        ),
                        has_children: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether or not the comment has replies.',
                            readOnly: true,
                          }),
                        ),
                        has_report: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not the comment the current user reported this as spam.',
                            readOnly: true,
                          }),
                        ),
                        is_abuse: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether or not the comment is flagged or confirmed spam.',
                            readOnly: true,
                          }),
                        ),
                        is_ham: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not an admin checked the legitimacy of this comment.',
                            readOnly: true,
                          }),
                        ),
                        modified: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether or not the comment has been edited.',
                            readOnly: true,
                          }),
                        ),
                        page: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the comment entity.',
                        readOnly: false,
                      }),
                    ),
                    id: Schema.String.annotate({
                      description: 'The identifier of the comment entity.',
                      readOnly: true,
                    }),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the comment.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'URLs to alternative representations of the comment entity.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.optionalKey(
                      Schema.Struct({
                        node: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A relationship to the node the comment is on.',
                            readOnly: true,
                          }),
                        ),
                        replies: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A relationship to the replies to the comment.',
                            readOnly: true,
                          }),
                        ),
                        reports: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A relationship to the reports connected to the comment.',
                            readOnly: true,
                          }),
                        ),
                        target: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A relationship to the target of the comment.',
                            readOnly: true,
                          }),
                        ),
                        user: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A relationship to the user who created the comment.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the comment entity.',
                        readOnly: false,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The type identifier of the comment entity (`comments`).',
                        readOnly: true,
                      }),
                    ),
                  }).annotate({
                    jsonSchemaExamples: [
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
