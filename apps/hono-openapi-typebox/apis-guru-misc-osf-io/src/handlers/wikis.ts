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
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          content_type: Type.String({
                            description: 'Content type of the wiki (`text/markdown`).',
                            readOnly: true,
                          }),
                          current_user_can_comment: Type.String({
                            description:
                              'Whether the current user is allowed to post comments on this wiki.',
                            readOnly: true,
                          }),
                          date_modified: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                          extra: Type.String({
                            description:
                              'A dictionary containing additional metadata about this wiki, including version information.',
                            readOnly: true,
                          }),
                          kind: Type.String({ description: 'The type of object.', readOnly: true }),
                          materialized_path: Type.String({
                            description: 'Materialized path to the wiki object.',
                            readOnly: true,
                          }),
                          name: Type.String({
                            description: 'The name/title of the wiki page.',
                            readOnly: true,
                          }),
                          path: Type.String({
                            description: 'Path to the wiki object.',
                            readOnly: true,
                          }),
                          size: Type.String({ description: 'Size of the wiki.', readOnly: true }),
                        },
                        { description: 'The properties of the wiki.', readOnly: false },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'The identifier of the wiki.', readOnly: true }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          download: Type.Optional(
                            Type.String({
                              description: 'The URL to download the content of the wiki.',
                              readOnly: true,
                            }),
                          ),
                          info: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for the wiki.',
                              readOnly: true,
                            }),
                          ),
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for the wiki.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description: 'URLs to alternative representations of the wiki.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Object(
                      {
                        comments: Type.String({
                          description: 'A relationship to the comments related to this wiki.',
                          readOnly: false,
                        }),
                        node: Type.String({
                          description: 'A relationship to the associated node.',
                          readOnly: false,
                        }),
                        user: Type.String({
                          description: 'A relationship to the user associated with this wiki.',
                          readOnly: false,
                        }),
                      },
                      {
                        description:
                          'URLs to other entities or entity collections that have a relationship to the wiki.',
                        readOnly: false,
                      },
                    ),
                    type: Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ wiki_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ wiki_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
