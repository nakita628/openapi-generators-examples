import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            child_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The number of children this taxonomy contains.'),
                              v.metadata({ readOnly: true }),
                            ),
                            parents: v.pipe(
                              v.array(v.string()),
                              v.description(
                                "An array of JSON objects containing keys for `text` (name) and `id` (unique identifier) of this taxonomy's parents",
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            text: v.pipe(
                              v.string(),
                              v.description('The text name of the taxonomy'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the taxonomy entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the taxonomy entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            parents: v.pipe(
                              v.array(v.string()),
                              v.description(
                                "An array of links to to this taxonomy's parents. This field is deprecated as of verson 2.4.",
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the taxonomy.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to alternative representations of the taxonomy entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the taxonomy entity (`taxonomies`).'),
                        v.metadata({ readOnly: true }),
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
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          child_count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of children this taxonomy contains.'),
                            v.metadata({ readOnly: true }),
                          ),
                          parents: v.pipe(
                            v.array(v.string()),
                            v.description(
                              "An array of JSON objects containing keys for `text` (name) and `id` (unique identifier) of this taxonomy's parents",
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          text: v.pipe(
                            v.string(),
                            v.description('The text name of the taxonomy'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the taxonomy entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the taxonomy entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.partial(
                        v.object({
                          parents: v.pipe(
                            v.array(v.string()),
                            v.description(
                              "An array of links to to this taxonomy's parents. This field is deprecated as of verson 2.4.",
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the taxonomy.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('URLs to alternative representations of the taxonomy entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type identifier of the taxonomy entity (`taxonomies`).'),
                      v.metadata({ readOnly: true }),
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
    validator('param', v.object({ taxonomy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
