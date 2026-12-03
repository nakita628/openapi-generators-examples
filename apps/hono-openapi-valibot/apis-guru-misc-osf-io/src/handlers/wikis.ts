import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  attributes: v.optional(
                    v.pipe(
                      v.object({
                        content_type: v.pipe(
                          v.string(),
                          v.description('Content type of the wiki (`text/markdown`).'),
                          v.metadata({ readOnly: true }),
                        ),
                        current_user_can_comment: v.pipe(
                          v.string(),
                          v.description(
                            'Whether the current user is allowed to post comments on this wiki.',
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
                            'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        extra: v.pipe(
                          v.string(),
                          v.description(
                            'A dictionary containing additional metadata about this wiki, including version information.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        kind: v.pipe(
                          v.string(),
                          v.description('The type of object.'),
                          v.metadata({ readOnly: true }),
                        ),
                        materialized_path: v.pipe(
                          v.string(),
                          v.description('Materialized path to the wiki object.'),
                          v.metadata({ readOnly: true }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The name/title of the wiki page.'),
                          v.metadata({ readOnly: true }),
                        ),
                        path: v.pipe(
                          v.string(),
                          v.description('Path to the wiki object.'),
                          v.metadata({ readOnly: true }),
                        ),
                        size: v.pipe(
                          v.string(),
                          v.description('Size of the wiki.'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                      v.description('The properties of the wiki.'),
                      v.metadata({ readOnly: false }),
                    ),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The identifier of the wiki.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  links: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          download: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The URL to download the content of the wiki.'),
                            v.metadata({ readOnly: true }),
                          ),
                          info: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the wiki.'),
                            v.metadata({ readOnly: true }),
                          ),
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the wiki.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('URLs to alternative representations of the wiki.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  relationships: v.pipe(
                    v.object({
                      comments: v.pipe(
                        v.string(),
                        v.description('A relationship to the comments related to this wiki.'),
                        v.metadata({ readOnly: false }),
                      ),
                      node: v.pipe(
                        v.string(),
                        v.description('A relationship to the associated node.'),
                        v.metadata({ readOnly: false }),
                      ),
                      user: v.pipe(
                        v.string(),
                        v.description('A relationship to the user associated with this wiki.'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.description(
                      'URLs to other entities or entity collections that have a relationship to the wiki.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type identifier of the wiki (`wikis`).'),
                    v.metadata({ readOnly: false }),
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
    validator('param', v.object({ wiki_id: v.string() })),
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
    validator('param', v.object({ wiki_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
