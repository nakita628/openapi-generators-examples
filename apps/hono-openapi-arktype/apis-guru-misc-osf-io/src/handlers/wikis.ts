import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'attributes?': type({
                    content_type: type('string').describe(
                      'Content type of the wiki (`text/markdown`).',
                    ),
                    current_user_can_comment: type('string').describe(
                      'Whether the current user is allowed to post comments on this wiki.',
                    ),
                    date_modified: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                    ),
                    extra: type('string').describe(
                      'A dictionary containing additional metadata about this wiki, including version information.',
                    ),
                    kind: type('string').describe('The type of object.'),
                    materialized_path: type('string').describe(
                      'Materialized path to the wiki object.',
                    ),
                    name: type('string').describe('The name/title of the wiki page.'),
                    path: type('string').describe('Path to the wiki object.'),
                    size: type('string').describe('Size of the wiki.'),
                  }).describe('The properties of the wiki.'),
                  'id?': type('string').describe('The identifier of the wiki.'),
                  'links?': type({
                    'download?': type('string.url').describe(
                      'The URL to download the content of the wiki.',
                    ),
                    'info?': type('string.url').describe('A link to the detail page for the wiki.'),
                    'self?': type('string.url').describe('A link to the detail page for the wiki.'),
                  }).describe('URLs to alternative representations of the wiki.'),
                  relationships: type({
                    comments: type('string').describe(
                      'A relationship to the comments related to this wiki.',
                    ),
                    node: type('string').describe('A relationship to the associated node.'),
                    user: type('string').describe(
                      'A relationship to the user associated with this wiki.',
                    ),
                  }).describe(
                    'URLs to other entities or entity collections that have a relationship to the wiki.',
                  ),
                  type: type('string').describe('The type identifier of the wiki (`wikis`).'),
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
    validator('param', type({ wiki_id: 'string' })),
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
    validator('param', type({ wiki_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
