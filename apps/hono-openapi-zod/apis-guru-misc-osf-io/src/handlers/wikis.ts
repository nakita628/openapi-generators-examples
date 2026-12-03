import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  attributes: z
                    .object({
                      content_type: z
                        .string()
                        .meta({
                          description: 'Content type of the wiki (`text/markdown`).',
                          readOnly: true,
                        }),
                      current_user_can_comment: z
                        .string()
                        .meta({
                          description:
                            'Whether the current user is allowed to post comments on this wiki.',
                          readOnly: true,
                        }),
                      date_modified: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                      extra: z
                        .string()
                        .meta({
                          description:
                            'A dictionary containing additional metadata about this wiki, including version information.',
                          readOnly: true,
                        }),
                      kind: z.string().meta({ description: 'The type of object.', readOnly: true }),
                      materialized_path: z
                        .string()
                        .meta({
                          description: 'Materialized path to the wiki object.',
                          readOnly: true,
                        }),
                      name: z
                        .string()
                        .meta({ description: 'The name/title of the wiki page.', readOnly: true }),
                      path: z
                        .string()
                        .meta({ description: 'Path to the wiki object.', readOnly: true }),
                      size: z.string().meta({ description: 'Size of the wiki.', readOnly: true }),
                    })
                    .meta({ description: 'The properties of the wiki.', readOnly: false })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'The identifier of the wiki.', readOnly: true })
                    .exactOptional(),
                  links: z
                    .object({
                      download: z
                        .url()
                        .meta({
                          description: 'The URL to download the content of the wiki.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      info: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for the wiki.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for the wiki.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'URLs to alternative representations of the wiki.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      comments: z
                        .string()
                        .meta({
                          description: 'A relationship to the comments related to this wiki.',
                          readOnly: false,
                        }),
                      node: z
                        .string()
                        .meta({
                          description: 'A relationship to the associated node.',
                          readOnly: false,
                        }),
                      user: z
                        .string()
                        .meta({
                          description: 'A relationship to the user associated with this wiki.',
                          readOnly: false,
                        }),
                    })
                    .meta({
                      description:
                        'URLs to other entities or entity collections that have a relationship to the wiki.',
                      readOnly: false,
                    }),
                  type: z
                    .string()
                    .meta({
                      description: 'The type identifier of the wiki (`wikis`).',
                      readOnly: false,
                    }),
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
    validator('param', z.object({ wiki_id: z.string() })),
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
    validator('param', z.object({ wiki_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
