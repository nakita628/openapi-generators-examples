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
                              toStandardSchemaV1(
                                Type.Union(
                                  [
                                    Type.Object(
                                      {
                                        categoryId: Type.String(),
                                        sort: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('""'),
                                              Type.Literal('discount:desc'),
                                              Type.Literal('release:desc'),
                                              Type.Literal('name:asc'),
                                              Type.Literal('name:desc'),
                                              Type.Literal('orders:desc'),
                                              Type.Literal('price:asc'),
                                              Type.Literal('price:desc'),
                                            ],
                                            { default: '""' },
                                          ),
                                        ),
                                      },
                                      { description: 'Configure a Category' },
                                    ),
                                    Type.Object(
                                      {
                                        brandId: Type.String(),
                                        sort: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('""'),
                                              Type.Literal('discount:desc'),
                                              Type.Literal('release:desc'),
                                              Type.Literal('name:asc'),
                                              Type.Literal('name:desc'),
                                              Type.Literal('orders:desc'),
                                              Type.Literal('price:asc'),
                                              Type.Literal('price:desc'),
                                            ],
                                            { default: '""' },
                                          ),
                                        ),
                                      },
                                      { description: 'Configure a Brand' },
                                    ),
                                    Type.Object(
                                      {
                                        clusterId: Type.String(),
                                        seo: Type.Object({
                                          description: Type.Optional(
                                            Type.String({
                                              description: 'Suggested for search engines',
                                              default: 'Page description',
                                            }),
                                          ),
                                          slug: Type.Optional(
                                            Type.String({
                                              pattern: '^/([a-zA-Z0-9]|-|/|_)*',
                                              description:
                                                "Final part of the page's address. No spaces allowed.",
                                              default: '/path/to/page',
                                            }),
                                          ),
                                          title: Type.Optional(
                                            Type.String({
                                              description:
                                                'Appears in the browser tab and is suggested for search engines',
                                              default: 'Page title',
                                            }),
                                          ),
                                        }),
                                        sort: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('""'),
                                              Type.Literal('discount:desc'),
                                              Type.Literal('release:desc'),
                                              Type.Literal('name:asc'),
                                              Type.Literal('name:desc'),
                                              Type.Literal('orders:desc'),
                                              Type.Literal('price:asc'),
                                              Type.Literal('price:desc'),
                                            ],
                                            { default: '""' },
                                          ),
                                        ),
                                      },
                                      { description: 'Configure a Collection' },
                                    ),
                                  ],
                                  { description: 'Definition of a Collection for the CMS' },
                                ),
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
                              toStandardSchemaV1(
                                Type.Object(
                                  {
                                    description: Type.Optional(
                                      Type.String({
                                        default:
                                          'A beautifuly designed site for general VTEX stores',
                                      }),
                                    ),
                                    slug: Type.Optional(
                                      Type.String({ default: '/landing-page-url' }),
                                    ),
                                    title: Type.Optional(
                                      Type.String({
                                        description:
                                          'Display this title when no other tile is available',
                                        default: 'Store Theme | VTEX FastStore',
                                      }),
                                    ),
                                    titleTemplate: Type.Optional(
                                      Type.String({ default: '%s | Store Theme' }),
                                    ),
                                  },
                                  { description: 'Configure global site metadata' },
                                ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      contentTypes: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              configurationSchemaSets: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      configurations: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {},
                                            {
                                              description:
                                                'Object with custom configurations of the Content Type tab.',
                                            },
                                          ),
                                          {
                                            description:
                                              'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                          },
                                        ),
                                      ),
                                      name: Type.Optional(
                                        Type.String({
                                          description: 'Name of the Content Type tab.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Object with data about a specific Content Type tab.',
                                    },
                                  ),
                                  {
                                    description:
                                      'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                                  },
                                ),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Content Type identifier specified in the FastStore project.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Content Type name specified in the FastStore project.',
                                }),
                              ),
                            },
                            { description: 'Object with data of a specific Content Type.' },
                          ),
                          { description: 'Array with data of each Content Type.' },
                        ),
                      ),
                    },
                    { description: '' },
                  ),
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
      toStandardSchemaV1(Type.Object({ builderId: Type.String({ examples: ['faststore'] }) })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Document ID presented in the URL path of a CMS preview.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of the page created via the CMS interface.',
                                }),
                              ),
                              parameters: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                  },
                                ),
                              ),
                              sections: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      data: Type.Optional(
                                        Type.Object(
                                          {},
                                          {
                                            description:
                                              'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                          },
                                        ),
                                      ),
                                      id: Type.Optional(
                                        Type.String({ description: 'Section ID.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'Section name.' }),
                                      ),
                                    },
                                    { description: 'Object with data about a specific section.' },
                                  ),
                                  { description: 'Sections that compose the page.' },
                                ),
                              ),
                              status: Type.Optional(
                                Type.String({ description: 'Current status of the page.' }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the Content Type defined in the FastStore project.',
                                }),
                              ),
                              versionId: Type.Optional(Type.String({ description: 'Version ID.' })),
                              versionStatus: Type.Optional(
                                Type.String({ description: 'Version status.' }),
                              ),
                            },
                            { description: 'Object with data from a specific page.' },
                          ),
                          {
                            description:
                              'Array with data from all pages of the given Content Type.',
                          },
                        ),
                      ),
                      hasNextPage: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates if there are more items to fetch.',
                        }),
                      ),
                      totalItems: Type.Optional(
                        Type.Integer({ description: 'Total number of results.' }),
                      ),
                    },
                    { description: '' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          builderId: Type.String({ examples: ['faststore'] }),
          'content-type': Type.String({ examples: ['plp'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          versionId: Type.Optional(
            Type.String({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: Type.Optional(Type.String({ examples: ['6196c277c6dce15f9709a2a7'] })),
          'filters[{field}]': Type.Optional(Type.String({ examples: ['published'] })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({ description: 'Document ID.' }),
                      name: Type.String({
                        description: 'Name of the page created in the CMS app.',
                      }),
                      sections: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              data: Type.Object(
                                {},
                                {
                                  description:
                                    'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                },
                              ),
                              id: Type.String({ description: 'Section ID.' }),
                              name: Type.String({ description: 'Section name.' }),
                            },
                            { description: 'Object with data about a specific section.' },
                          ),
                          { description: 'Sections that compose the page.' },
                        ),
                      ),
                      status: Type.String({ description: 'Current status of the page.' }),
                      type: Type.String({
                        description: 'Name of the Content Type defined in the FastStore project.',
                      }),
                      versionId: Type.Optional(Type.String({ description: 'Version ID.' })),
                      versionStatus: Type.Optional(Type.String({ description: 'Version status' })),
                    },
                    {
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
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          builderId: Type.String({ examples: ['faststore'] }),
          'content-type': Type.String({ examples: ['plp'] }),
          'document-id': Type.String({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          versionId: Type.Optional(
            Type.String({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] }),
          ),
          releaseId: Type.Optional(Type.String({ examples: ['6196c277c6dce15f9709a2a7'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
