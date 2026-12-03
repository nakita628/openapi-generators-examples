import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                              v.pipe(
                                v.union([
                                  v.pipe(
                                    v.object({
                                      categoryId: v.string(),
                                      sort: v.optional(
                                        v.picklist([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ]),
                                        '""',
                                      ),
                                    }),
                                    v.description('Configure a Category'),
                                  ),
                                  v.pipe(
                                    v.object({
                                      brandId: v.string(),
                                      sort: v.optional(
                                        v.picklist([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ]),
                                        '""',
                                      ),
                                    }),
                                    v.description('Configure a Brand'),
                                  ),
                                  v.pipe(
                                    v.object({
                                      clusterId: v.string(),
                                      seo: v.object({
                                        description: v.pipe(
                                          v.optional(v.string(), 'Page description'),
                                          v.description('Suggested for search engines'),
                                        ),
                                        slug: v.pipe(
                                          v.optional(
                                            v.pipe(v.string(), v.regex(/^\/([a-zA-Z0-9]|-|\/|_)*/)),
                                            '/path/to/page',
                                          ),
                                          v.description(
                                            "Final part of the page's address. No spaces allowed.",
                                          ),
                                        ),
                                        title: v.pipe(
                                          v.optional(v.string(), 'Page title'),
                                          v.description(
                                            'Appears in the browser tab and is suggested for search engines',
                                          ),
                                        ),
                                      }),
                                      sort: v.optional(
                                        v.picklist([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ]),
                                        '""',
                                      ),
                                    }),
                                    v.description('Configure a Collection'),
                                  ),
                                ]),
                                v.description('Definition of a Collection for the CMS'),
                              ),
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
                              v.pipe(
                                v.object({
                                  description: v.optional(
                                    v.string(),
                                    'A beautifuly designed site for general VTEX stores',
                                  ),
                                  slug: v.optional(v.string(), '/landing-page-url'),
                                  title: v.pipe(
                                    v.optional(v.string(), 'Store Theme | VTEX FastStore'),
                                    v.description(
                                      'Display this title when no other tile is available',
                                    ),
                                  ),
                                  titleTemplate: v.optional(v.string(), '%s | Store Theme'),
                                }),
                                v.description('Configure global site metadata'),
                              ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      contentTypes: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                configurationSchemaSets: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          configurations: v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({}),
                                                v.description(
                                                  'Object with custom configurations of the Content Type tab.',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Name of the Content Type tab.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Object with data about a specific Content Type tab.',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                                  ),
                                ),
                                id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Content Type identifier specified in the FastStore project.',
                                  ),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Content Type name specified in the FastStore project.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Object with data of a specific Content Type.'),
                          ),
                        ),
                        v.description('Array with data of each Content Type.'),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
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
    validator(
      'param',
      v.object({ builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })) }),
    ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Document ID presented in the URL path of a CMS preview.',
                                  ),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the page created via the CMS interface.'),
                                ),
                                parameters: v.pipe(
                                  v.object({}),
                                  v.description(
                                    'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                  ),
                                ),
                                sections: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          data: v.pipe(
                                            v.object({}),
                                            v.description(
                                              'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                            ),
                                          ),
                                          id: v.pipe(v.string(), v.description('Section ID.')),
                                          name: v.pipe(v.string(), v.description('Section name.')),
                                        }),
                                      ),
                                      v.description('Object with data about a specific section.'),
                                    ),
                                  ),
                                  v.description('Sections that compose the page.'),
                                ),
                                status: v.pipe(
                                  v.string(),
                                  v.description('Current status of the page.'),
                                ),
                                type: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the Content Type defined in the FastStore project.',
                                  ),
                                ),
                                versionId: v.pipe(v.string(), v.description('Version ID.')),
                                versionStatus: v.pipe(v.string(), v.description('Version status.')),
                              }),
                            ),
                            v.description('Object with data from a specific page.'),
                          ),
                        ),
                        v.description('Array with data from all pages of the given Content Type.'),
                      ),
                      hasNextPage: v.pipe(
                        v.boolean(),
                        v.description('Indicates if there are more items to fetch.'),
                      ),
                      totalItems: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of results.'),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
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
    validator(
      'param',
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          versionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
          'filters[{field}]': v.pipe(v.string(), v.metadata({ examples: ['published'] })),
        }),
      ),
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
                v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('Document ID.')),
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the page created in the CMS app.'),
                    ),
                    sections: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              data: v.pipe(
                                v.object({}),
                                v.description(
                                  'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                ),
                              ),
                              id: v.pipe(v.string(), v.description('Section ID.')),
                              name: v.pipe(v.string(), v.description('Section name.')),
                            }),
                            v.description('Object with data about a specific section.'),
                          ),
                        ),
                        v.description('Sections that compose the page.'),
                      ),
                    ),
                    status: v.pipe(v.string(), v.description('Current status of the page.')),
                    type: v.pipe(
                      v.string(),
                      v.description('Name of the Content Type defined in the FastStore project.'),
                    ),
                    versionId: v.optional(v.pipe(v.string(), v.description('Version ID.'))),
                    versionStatus: v.optional(v.pipe(v.string(), v.description('Version status'))),
                  }),
                  v.description('Object containing the data related to a specific page.'),
                  v.metadata({
                    examples: [
                      {
                        id: 'ad2fd81d-a53c-4281-8d01-a4fc2f274db3',
                        name: 'Home',
                        sections: [
                          {
                            data: {
                              actionLink: 'link.url.com',
                              dismissible: true,
                              icon: 'Bell',
                              linkText: 'alert link',
                              text: 'alert text',
                            },
                            id: '1651804180614',
                            name: 'Alert',
                          },
                          {
                            data: {
                              imageAlt: 'hero image',
                              imageSrc:
                                'https://storeframework.vtexassets.com/assets/vtex.file-manager-graphql/images/299f7d32-bb6a-40fd-82a0-4af5573ba572___17239443c00c1e894cff10ca05018058.jpg',
                              link: '/office',
                              linkText: 'See all',
                              subtitle:
                                'At FastStore you can shop the best tech of 2022. Enjoy and get 10% off on your first purchase.',
                              title: 'New Products Available',
                            },
                            id: '1647286556072',
                            name: 'Hero',
                          },
                          {
                            data: {
                              after: '0',
                              first: 5,
                              selectedFacets: [{ key: 'productClusterIds', value: '140' }],
                              sort: 'score_desc',
                              title: 'Most Wanted!',
                            },
                            id: '1649293076336',
                            name: 'ProductShelf',
                          },
                          {
                            data: {
                              after: '0',
                              first: 3,
                              selectedFacets: [{ key: 'productClusterIds', value: '141' }],
                              sort: 'score_desc',
                              title: 'Just Arrived',
                            },
                            id: '1649293548351',
                            name: 'ProductTiles',
                          },
                          {
                            data: {
                              actionLabel: 'See all',
                              actionPath: '/office',
                              caption: 'Enjoy and get 10% off on your first purchase!!',
                              title: 'Receive our news and promotions in advance.',
                            },
                            id: '1647286735093',
                            name: 'BannerText',
                          },
                          {
                            data: {
                              after: '0',
                              first: 5,
                              selectedFacets: [{ key: 'productClusterIds', value: '142' }],
                              sort: 'score_desc',
                              title: 'Deals & Promotions',
                            },
                            id: '1649293131632',
                            name: 'ProductShelf',
                          },
                        ],
                        status: 'published',
                        type: 'home',
                        versionId: 'e3867e2c-7082-4fe6-83ed-c473242b6970',
                        versionStatus: 'publishing',
                      },
                    ],
                  }),
                ),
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
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
        'document-id': v.pipe(
          v.string(),
          v.metadata({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          versionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
