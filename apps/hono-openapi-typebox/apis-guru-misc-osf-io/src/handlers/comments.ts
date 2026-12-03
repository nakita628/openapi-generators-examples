import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      attributes: Type.Optional(
                        Type.Object(
                          {
                            can_edit: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not the current user has permission to edit this comment',
                                readOnly: true,
                              }),
                            ),
                            content: Type.Optional(
                              Type.String({
                                description: 'The content of the comment.',
                                readOnly: false,
                              }),
                            ),
                            date_created: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'The time at which the comment was created, as an iso8601 formatted timestamp.',
                                readOnly: true,
                              }),
                            ),
                            date_modified: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                                readOnly: true,
                              }),
                            ),
                            deleted: Type.Optional(
                              Type.Boolean({
                                description: 'Whether or not the comment is deleted.',
                                readOnly: true,
                              }),
                            ),
                            has_children: Type.Optional(
                              Type.Boolean({
                                description: 'Whether or not the comment has replies.',
                                readOnly: true,
                              }),
                            ),
                            has_report: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not the comment the current user reported this as spam.',
                                readOnly: true,
                              }),
                            ),
                            is_abuse: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not the comment is flagged or confirmed spam.',
                                readOnly: true,
                              }),
                            ),
                            is_ham: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether or not an admin checked the legitimacy of this comment.',
                                readOnly: true,
                              }),
                            ),
                            modified: Type.Optional(
                              Type.Boolean({
                                description: 'Whether or not the comment has been edited.',
                                readOnly: true,
                              }),
                            ),
                            page: Type.Optional(
                              Type.String({
                                description:
                                  'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                                readOnly: true,
                              }),
                            ),
                          },
                          { description: 'The properties of the comment entity.', readOnly: false },
                        ),
                      ),
                      id: Type.String({
                        description: 'The identifier of the comment entity.',
                        readOnly: true,
                      }),
                      links: Type.Optional(
                        Type.Object(
                          {
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for the comment.',
                                readOnly: true,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the comment entity.',
                            readOnly: true,
                          },
                        ),
                      ),
                      relationships: Type.Optional(
                        Type.Object(
                          {
                            node: Type.Optional(
                              Type.String({
                                description: 'A relationship to the node the comment is on.',
                                readOnly: true,
                              }),
                            ),
                            replies: Type.Optional(
                              Type.String({
                                description: 'A relationship to the replies to the comment.',
                                readOnly: true,
                              }),
                            ),
                            reports: Type.Optional(
                              Type.String({
                                description:
                                  'A relationship to the reports connected to the comment.',
                                readOnly: true,
                              }),
                            ),
                            target: Type.Optional(
                              Type.String({
                                description: 'A relationship to the target of the comment.',
                                readOnly: true,
                              }),
                            ),
                            user: Type.Optional(
                              Type.String({
                                description: 'A relationship to the user who created the comment.',
                                readOnly: true,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to other entities or entity collections that have a relationship to the comment entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description: 'The type identifier of the comment entity (`comments`).',
                          readOnly: true,
                        }),
                      ),
                    },
                    {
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
                    },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          {
            examples: [
              {
                data: {
                  attributes: { content: 'changed comment content' },
                  id: '{comment_id}',
                  type: 'comments',
                },
              },
            ],
          },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ comment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
