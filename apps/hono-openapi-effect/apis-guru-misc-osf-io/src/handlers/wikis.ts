import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const wikisHandler = new Hono()
  .get(
    '/wikis/:wiki_id/',
    describeRoute({
      description:
        'Retrieves the details about a specific wiki.\nA wiki is a collection of markdown text pages that can be used to describe the project or dataset of contained in the attached node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested wiki, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'wiki_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        content_type: Schema.String.annotate({
                          description: 'Content type of the wiki (`text/markdown`).',
                          readOnly: true,
                        }),
                        current_user_can_comment: Schema.String.annotate({
                          description:
                            'Whether the current user is allowed to post comments on this wiki.',
                          readOnly: true,
                        }),
                        date_modified: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                        extra: Schema.String.annotate({
                          description:
                            'A dictionary containing additional metadata about this wiki, including version information.',
                          readOnly: true,
                        }),
                        kind: Schema.String.annotate({
                          description: 'The type of object.',
                          readOnly: true,
                        }),
                        materialized_path: Schema.String.annotate({
                          description: 'Materialized path to the wiki object.',
                          readOnly: true,
                        }),
                        name: Schema.String.annotate({
                          description: 'The name/title of the wiki page.',
                          readOnly: true,
                        }),
                        path: Schema.String.annotate({
                          description: 'Path to the wiki object.',
                          readOnly: true,
                        }),
                        size: Schema.String.annotate({
                          description: 'Size of the wiki.',
                          readOnly: true,
                        }),
                      }).annotate({ description: 'The properties of the wiki.', readOnly: false }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The identifier of the wiki.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        download: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'The URL to download the content of the wiki.',
                            readOnly: true,
                          }),
                        ),
                        info: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the wiki.',
                            readOnly: true,
                          }),
                        ),
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the wiki.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'URLs to alternative representations of the wiki.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.Struct({
                      comments: Schema.String.annotate({
                        description: 'A relationship to the comments related to this wiki.',
                        readOnly: false,
                      }),
                      node: Schema.String.annotate({
                        description: 'A relationship to the associated node.',
                        readOnly: false,
                      }),
                      user: Schema.String.annotate({
                        description: 'A relationship to the user associated with this wiki.',
                        readOnly: false,
                      }),
                    }).annotate({
                      description:
                        'URLs to other entities or entity collections that have a relationship to the wiki.',
                      readOnly: false,
                    }),
                    type: Schema.String.annotate({
                      description: 'The type identifier of the wiki (`wikis`).',
                      readOnly: false,
                    }),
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
                        content_type: 'text/markdown',
                        current_user_can_comment: true,
                        date_modified: '2017-02-16T15:45:57.671957',
                        extra: { version: 47 },
                        kind: 'file',
                        materialized_path: '/zveyb',
                        name: 'home',
                        path: '/zveyb',
                        size: 552,
                      },
                      id: 'xu77p',
                      links: {
                        download: 'https://api.osf.io/v2/wikis/zveyb/content/',
                        info: 'https://api.osf.io/v2/wikis/zveyb/',
                        self: 'https://api.osf.io/v2/wikis/zveyb/',
                      },
                      relationships: {
                        comments: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/tvyxz/comments/?filter%5Btarget%5D=zveyb',
                              meta: {},
                            },
                          },
                        },
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/tvyxz/', meta: {} },
                          },
                        },
                        user: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/5k3hq/', meta: {} },
                          },
                        },
                      },
                      type: 'wikis',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Wiki',
      tags: ['Wikis'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wikis/:wiki_id/content/',
    describeRoute({
      description:
        'Retrieves the plaintext content of a wiki in markdown format.\n#### Returns\nReturns `text/markdown` of the wiki content itself.\nIf the request is unsuccessful, plaintext with the error message will be displayed.',
      operationId: 'wiki_content',
      responses: { '200': { description: 'OK' } },
      summary: 'Retrieve the Content of a Wiki',
      tags: ['Wikis'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ wiki_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
