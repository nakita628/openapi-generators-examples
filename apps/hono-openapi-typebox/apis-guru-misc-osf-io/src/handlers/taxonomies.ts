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

export const taxonomiesHandler = new Hono()
  .get(
    '/taxonomies/',
    describeRoute({
      description:
        "\nA paginated list of all [bepress disciplines taxonomies](https://www.bepress.com/wp-content/uploads/2016/12/Digital-Commons-Disciplines-taxonomy-2017-01.pdf).\nNote: this API endpoint is under active development, and is subject to change in the future.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 taxonomies. Each resource in the array is a separate taxonomy object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include taxonomies that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/taxonomies/?filter['id']='{taxonomy_id}'.\n\nTaxonomies may be filtered by their `id`, `parents`, and `text`.",
      operationId: 'taxonomies_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      attributes: Type.Optional(
                        Type.Object(
                          {
                            child_count: Type.Optional(
                              Type.Integer({
                                description: 'The number of children this taxonomy contains.',
                                readOnly: true,
                              }),
                            ),
                            parents: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  "An array of JSON objects containing keys for `text` (name) and `id` (unique identifier) of this taxonomy's parents",
                                readOnly: true,
                              }),
                            ),
                            text: Type.Optional(
                              Type.String({
                                description: 'The text name of the taxonomy',
                                readOnly: true,
                              }),
                            ),
                          },
                          { description: 'The properties of the taxonomy entity.', readOnly: true },
                        ),
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'The identifier of the taxonomy entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Type.Optional(
                        Type.Object(
                          {
                            parents: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  "An array of links to to this taxonomy's parents. This field is deprecated as of verson 2.4.",
                                readOnly: true,
                              }),
                            ),
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for the taxonomy.',
                                readOnly: true,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the taxonomy entity.',
                            readOnly: true,
                          },
                        ),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description: 'The type identifier of the taxonomy entity (`taxonomies`).',
                          readOnly: true,
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          child_count: 0,
                          parents: [{ id: '584240d954be81056ceca97a', text: 'Philosophy' }],
                          text: 'History of Philosophy',
                        },
                        id: '584240d854be81056ceca838',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240d954be81056ceca97a/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca838/',
                        },
                        type: 'taxonomies',
                      },
                      {
                        attributes: {
                          child_count: 0,
                          parents: [{ id: '584240db54be81056cecacd3', text: 'Law' }],
                          text: 'Animal Law',
                        },
                        id: '584240d854be81056ceca839',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240db54be81056cecacd3/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca839/',
                        },
                        type: 'taxonomies',
                      },
                      {
                        attributes: {
                          child_count: 0,
                          parents: [{ id: '584240db54be81056cecacd3', text: 'Law' }],
                          text: 'Consumer Protection Law',
                        },
                        id: '584240d854be81056ceca83a',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240db54be81056cecacd3/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca83a/',
                        },
                        type: 'taxonomies',
                      },
                      {
                        attributes: {
                          child_count: 0,
                          parents: [{ id: '584240da54be81056cecaa9c', text: 'Religion' }],
                          text: 'Missions and World Christianity',
                        },
                        id: '584240d854be81056ceca83b',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240da54be81056cecaa9c/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca83b/',
                        },
                        type: 'taxonomies',
                      },
                      {
                        attributes: {
                          child_count: 0,
                          parents: [
                            {
                              id: '584240d954be81056ceca8fd',
                              text: 'Teacher Education and Professional Development',
                            },
                          ],
                          text: 'Other Teacher Education and Professional Development',
                        },
                        id: '584240d854be81056ceca83c',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240d954be81056ceca8fd/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca83c/',
                        },
                        type: 'taxonomies',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: null,
                      next: null,
                      per_page: 10,
                      prev: null,
                      total: 5,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all taxonomies',
      tags: ['Taxonomies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/:taxonomy_id/',
    describeRoute({
      description:
        'Retrieves the details of a taxonomy.\n#### Returns\n\nReturns a JSON object with a `data` key containing the representation of the requested taxonomy, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'taxonomies_read',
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
                          child_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of children this taxonomy contains.',
                              readOnly: true,
                            }),
                          ),
                          parents: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                "An array of JSON objects containing keys for `text` (name) and `id` (unique identifier) of this taxonomy's parents",
                              readOnly: true,
                            }),
                          ),
                          text: Type.Optional(
                            Type.String({
                              description: 'The text name of the taxonomy',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the taxonomy entity.', readOnly: true },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The identifier of the taxonomy entity.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          parents: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                "An array of links to to this taxonomy's parents. This field is deprecated as of verson 2.4.",
                              readOnly: true,
                            }),
                          ),
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for the taxonomy.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs to alternative representations of the taxonomy entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description: 'The type identifier of the taxonomy entity (`taxonomies`).',
                        readOnly: true,
                      }),
                    ),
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
                        child_count: 0,
                        parents: [{ id: '584240da54be81056cecab8f', text: 'Economics' }],
                        text: 'Public Economics',
                      },
                      id: '584240d954be81056ceca841',
                      links: {
                        parents: ['https://api.osf.io/v2/taxonomies/584240da54be81056cecab8f/'],
                        self: 'https://api.osf.io/v2/taxonomies/584240d954be81056ceca841/',
                      },
                      type: 'taxonomies',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a taxonomy',
      tags: ['Taxonomies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
