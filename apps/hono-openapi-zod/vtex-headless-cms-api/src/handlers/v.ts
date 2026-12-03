import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                              z
                                .xor([
                                  z
                                    .object({
                                      categoryId: z.string(),
                                      sort: z
                                        .enum([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ])
                                        .default('""'),
                                    })
                                    .meta({ description: 'Configure a Category' }),
                                  z
                                    .object({
                                      brandId: z.string(),
                                      sort: z
                                        .enum([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ])
                                        .default('""'),
                                    })
                                    .meta({ description: 'Configure a Brand' }),
                                  z
                                    .object({
                                      clusterId: z.string(),
                                      seo: z.object({
                                        description: z
                                          .string()
                                          .default('Page description')
                                          .meta({ description: 'Suggested for search engines' }),
                                        slug: z
                                          .string()
                                          .regex(/^\/([a-zA-Z0-9]|-|\/|_)*/)
                                          .default('/path/to/page')
                                          .meta({
                                            description:
                                              "Final part of the page's address. No spaces allowed.",
                                          }),
                                        title: z
                                          .string()
                                          .default('Page title')
                                          .meta({
                                            description:
                                              'Appears in the browser tab and is suggested for search engines',
                                          }),
                                      }),
                                      sort: z
                                        .enum([
                                          '""',
                                          'discount:desc',
                                          'release:desc',
                                          'name:asc',
                                          'name:desc',
                                          'orders:desc',
                                          'price:asc',
                                          'price:desc',
                                        ])
                                        .default('""'),
                                    })
                                    .meta({ description: 'Configure a Collection' }),
                                ])
                                .meta({ description: 'Definition of a Collection for the CMS' }),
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
                              z
                                .object({
                                  description: z
                                    .string()
                                    .default('A beautifuly designed site for general VTEX stores')
                                    .exactOptional(),
                                  slug: z.string().default('/landing-page-url').exactOptional(),
                                  title: z
                                    .string()
                                    .default('Store Theme | VTEX FastStore')
                                    .meta({
                                      description:
                                        'Display this title when no other tile is available',
                                    })
                                    .exactOptional(),
                                  titleTemplate: z
                                    .string()
                                    .default('%s | Store Theme')
                                    .exactOptional(),
                                })
                                .meta({ description: 'Configure global site metadata' }),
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
                z
                  .object({
                    contentTypes: z
                      .array(
                        z
                          .object({
                            configurationSchemaSets: z
                              .array(
                                z
                                  .object({
                                    configurations: z
                                      .array(
                                        z
                                          .object({})
                                          .meta({
                                            description:
                                              'Object with custom configurations of the Content Type tab.',
                                          }),
                                      )
                                      .meta({
                                        description:
                                          'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the Content Type tab.' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Object with data about a specific Content Type tab.',
                                  }),
                              )
                              .meta({
                                description:
                                  'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Content Type identifier specified in the FastStore project.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description:
                                  'Content Type name specified in the FastStore project.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Object with data of a specific Content Type.' }),
                      )
                      .meta({ description: 'Array with data of each Content Type.' })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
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
    validator('param', z.object({ builderId: z.string().meta({ examples: ['faststore'] }) })),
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
                z
                  .object({
                    data: z
                      .array(
                        z
                          .object({
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Document ID presented in the URL path of a CMS preview.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description: 'Name of the page created via the CMS interface.',
                              })
                              .exactOptional(),
                            parameters: z
                              .object({})
                              .meta({
                                description:
                                  'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                              })
                              .exactOptional(),
                            sections: z
                              .array(
                                z
                                  .object({
                                    data: z
                                      .object({})
                                      .meta({
                                        description:
                                          'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                      })
                                      .exactOptional(),
                                    id: z
                                      .string()
                                      .meta({ description: 'Section ID.' })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'Section name.' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Object with data about a specific section.',
                                  }),
                              )
                              .meta({ description: 'Sections that compose the page.' })
                              .exactOptional(),
                            status: z
                              .string()
                              .meta({ description: 'Current status of the page.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Name of the Content Type defined in the FastStore project.',
                              })
                              .exactOptional(),
                            versionId: z
                              .string()
                              .meta({ description: 'Version ID.' })
                              .exactOptional(),
                            versionStatus: z
                              .string()
                              .meta({ description: 'Version status.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Object with data from a specific page.' }),
                      )
                      .meta({
                        description: 'Array with data from all pages of the given Content Type.',
                      })
                      .exactOptional(),
                    hasNextPage: z
                      .boolean()
                      .meta({ description: 'Indicates if there are more items to fetch.' })
                      .exactOptional(),
                    totalItems: z
                      .int()
                      .meta({ description: 'Total number of results.' })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
        'filters[{field}]': z
          .string()
          .meta({ examples: ['published'] })
          .exactOptional(),
      }),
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
                z
                  .object({
                    id: z.string().meta({ description: 'Document ID.' }),
                    name: z
                      .string()
                      .meta({ description: 'Name of the page created in the CMS app.' }),
                    sections: z
                      .array(
                        z
                          .object({
                            data: z
                              .object({})
                              .meta({
                                description:
                                  'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                              }),
                            id: z.string().meta({ description: 'Section ID.' }),
                            name: z.string().meta({ description: 'Section name.' }),
                          })
                          .meta({ description: 'Object with data about a specific section.' }),
                      )
                      .meta({ description: 'Sections that compose the page.' })
                      .exactOptional(),
                    status: z.string().meta({ description: 'Current status of the page.' }),
                    type: z
                      .string()
                      .meta({
                        description: 'Name of the Content Type defined in the FastStore project.',
                      }),
                    versionId: z.string().meta({ description: 'Version ID.' }).exactOptional(),
                    versionStatus: z
                      .string()
                      .meta({ description: 'Version status' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Object containing the data related to a specific page.',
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
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
        'document-id': z.string().meta({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
