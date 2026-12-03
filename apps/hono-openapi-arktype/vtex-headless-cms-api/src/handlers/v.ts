import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    describeRoute({
      deprecated: false,
      description: 'Gets data from all Content Types.',
      operationId: 'GetAllContentTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                contentTypes: [
                  { configurationSchemaSets: [], id: 'home', name: 'Home Page' },
                  {
                    configurationSchemaSets: [
                      {
                        configurations: [
                          {
                            name: 'Collection',
                            schema: resolver(
                              type(
                                type(
                                  type({
                                    categoryId: 'string',
                                    sort: type.enumerated(
                                      '""',
                                      'discount:desc',
                                      'release:desc',
                                      'name:asc',
                                      'name:desc',
                                      'orders:desc',
                                      'price:asc',
                                      'price:desc',
                                    ),
                                  }).describe('Configure a Category'),
                                ).or(
                                  type({
                                    brandId: 'string',
                                    sort: type.enumerated(
                                      '""',
                                      'discount:desc',
                                      'release:desc',
                                      'name:asc',
                                      'name:desc',
                                      'orders:desc',
                                      'price:asc',
                                      'price:desc',
                                    ),
                                  }).describe('Configure a Brand'),
                                ),
                              )
                                .or(
                                  type({
                                    clusterId: 'string',
                                    seo: type({
                                      description: type('string').describe(
                                        'Suggested for search engines',
                                      ),
                                      slug: type('string')
                                        .and(/^\/([a-zA-Z0-9]|-|\/|_)*/)
                                        .describe(
                                          "Final part of the page's address. No spaces allowed.",
                                        ),
                                      title: type('string').describe(
                                        'Appears in the browser tab and is suggested for search engines',
                                      ),
                                    }),
                                    sort: type.enumerated(
                                      '""',
                                      'discount:desc',
                                      'release:desc',
                                      'name:asc',
                                      'name:desc',
                                      'orders:desc',
                                      'price:asc',
                                      'price:desc',
                                    ),
                                  }).describe('Configure a Collection'),
                                )
                                .describe('Definition of a Collection for the CMS'),
                            ),
                          },
                        ],
                        name: 'Parameters',
                      },
                    ],
                    id: 'plp',
                    name: 'PLP',
                  },
                  {
                    configurationSchemaSets: [
                      {
                        configurations: [
                          {
                            name: 'siteMetadataWithSlug',
                            schema: resolver(
                              type({
                                'description?': 'string',
                                'slug?': 'string',
                                'title?': type('string').describe(
                                  'Display this title when no other tile is available',
                                ),
                                'titleTemplate?': 'string',
                              }).describe('Configure global site metadata'),
                            ),
                          },
                        ],
                        name: 'SEO',
                      },
                    ],
                    id: 'institutionalPage',
                    name: 'Institutional page',
                  },
                ],
              },
              schema: resolver(
                type({
                  'contentTypes?': type(
                    type({
                      'configurationSchemaSets?': type(
                        type({
                          'configurations?': type(
                            type({}).describe(
                              'Object with custom configurations of the Content Type tab.',
                            ),
                          )
                            .array()
                            .describe(
                              'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                            ),
                          'name?': type('string').describe('Name of the Content Type tab.'),
                        }).describe('Object with data about a specific Content Type tab.'),
                      )
                        .array()
                        .describe(
                          'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                        ),
                      'id?': type('string').describe(
                        'Content Type identifier specified in the FastStore project.',
                      ),
                      'name?': type('string').describe(
                        'Content Type name specified in the FastStore project.',
                      ),
                    }).describe('Object with data of a specific Content Type.'),
                  )
                    .array()
                    .describe('Array with data of each Content Type.'),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '404': { content: {}, description: 'Not Found', headers: {} },
        '500': { content: {}, description: 'Internal Server Error', headers: {} },
      },
      summary: 'Get all Content Types',
      tags: ['Pages'],
    }),
    validator('param', type({ builderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    describeRoute({
      deprecated: false,
      description: 'Gets data from all pages of a given Content Type.',
      operationId: 'GetPagesbyContentType',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    id: 'd05d3db8-62b2-4f0b-9b70-d6d25ff29b6e',
                    name: 'Electronics',
                    parameters: { collection: { brandId: '123', sort: '""' } },
                    sections: [
                      {
                        data: {
                          content:
                            '{"blocks":[{"key":"dtg7g","text":"-","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
                        },
                        id: '1632244409269',
                        name: 'RichText',
                      },
                      {
                        data: {
                          content:
                            '{"blocks":[{"key":"2qtft","text":",","type":"unstyled","depth":0,"inlineStyleRanges":[],"entityRanges":[],"data":{}}],"entityMap":{}}',
                        },
                        id: '1632244445091',
                        name: 'RichText',
                      },
                    ],
                    status: 'published',
                    type: 'plp',
                    versionId: 'ed51d1cd-e020-4f16-b48b-ca83e720472d',
                    versionStatus: 'published',
                  },
                  {
                    id: '4ab6388d-79e6-492f-adda-3e251b85eeb6',
                    name: 'Beauty',
                    parameters: {
                      collection: {
                        clusterId: '1182',
                        seo: {
                          description: 'beauty products',
                          slug: '/beauty',
                          title: 'Page title',
                        },
                        sort: '""',
                      },
                    },
                    sections: [
                      {
                        data: {
                          alt: 'beauty',
                          description: 'beauty products',
                          desktop: {
                            srcSet:
                              'https://storecomponents.vtexassets.com/assets/vtex.file-manager-graphql/images/dda7c17e-5182-4439-b5af-94f651e2d835___1ef09be73ec9e80c719da13432666441.jpeg',
                          },
                          mobile: {
                            srcSet:
                              'https://storecomponents.vtexassets.com/assets/vtex.file-manager-graphql/images/ed8ef334-c1e5-4269-8728-34dbffeda424___1ef09be73ec9e80c719da13432666441.jpeg',
                          },
                          title: 'beauty',
                        },
                        id: '1643319987751',
                        name: 'SearchBanner',
                      },
                    ],
                    status: 'published',
                    type: 'plp',
                    versionId: '95f940d4-584e-4b3d-9872-8c713ba42583',
                    versionStatus: 'published',
                  },
                ],
                hasNextPage: false,
                totalItems: 2,
              },
              schema: resolver(
                type({
                  'data?': type(
                    type({
                      'id?': type('string').describe(
                        'Document ID presented in the URL path of a CMS preview.',
                      ),
                      'name?': type('string').describe(
                        'Name of the page created via the CMS interface.',
                      ),
                      'parameters?': type({}).describe(
                        'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                      ),
                      'sections?': type(
                        type({
                          'data?': type({}).describe(
                            'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                          ),
                          'id?': type('string').describe('Section ID.'),
                          'name?': type('string').describe('Section name.'),
                        }).describe('Object with data about a specific section.'),
                      )
                        .array()
                        .describe('Sections that compose the page.'),
                      'status?': type('string').describe('Current status of the page.'),
                      'type?': type('string').describe(
                        'Name of the Content Type defined in the FastStore project.',
                      ),
                      'versionId?': type('string').describe('Version ID.'),
                      'versionStatus?': type('string').describe('Version status.'),
                    }).describe('Object with data from a specific page.'),
                  )
                    .array()
                    .describe('Array with data from all pages of the given Content Type.'),
                  'hasNextPage?': type('boolean').describe(
                    'Indicates if there are more items to fetch.',
                  ),
                  'totalItems?': type('number.integer').describe('Total number of results.'),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '404': { content: {}, description: 'Not Found', headers: {} },
        '500': { content: {}, description: 'Internal Server Error', headers: {} },
      },
      summary: 'Get all CMS pages by Content Type',
      tags: ['Pages'],
    }),
    validator('param', type({ builderId: 'string', 'content-type': 'string' })),
    validator(
      'query',
      type({ 'versionId?': 'string', 'releaseId?': 'string', 'filters[{field}]?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    describeRoute({
      deprecated: false,
      description: 'Gets all data from a given page.',
      operationId: 'GetCMSpage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('Document ID.'),
                  name: type('string').describe('Name of the page created in the CMS app.'),
                  'sections?': type(
                    type({
                      data: type({}).describe(
                        'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                      ),
                      id: type('string').describe('Section ID.'),
                      name: type('string').describe('Section name.'),
                    }).describe('Object with data about a specific section.'),
                  )
                    .array()
                    .describe('Sections that compose the page.'),
                  status: type('string').describe('Current status of the page.'),
                  type: type('string').describe(
                    'Name of the Content Type defined in the FastStore project.',
                  ),
                  'versionId?': type('string').describe('Version ID.'),
                  'versionStatus?': type('string').describe('Version status'),
                }).describe('Object containing the data related to a specific page.'),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '404': { content: {}, description: 'Not Found', headers: {} },
        '500': { content: {}, description: 'Internal Server Error', headers: {} },
      },
      summary: 'Get CMS page',
      tags: ['Pages'],
    }),
    validator(
      'param',
      type({ builderId: 'string', 'content-type': 'string', 'document-id': 'string' }),
    ),
    validator('query', type({ 'versionId?': 'string', 'releaseId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
