import { t, type UnwrapSchema } from 'elysia'

export const VModel = {
  GetAllContentTypesParams: t.Object({ builderId: t.String({ example: 'faststore' }) }),
  GetAllContentTypesResponse200: t.Object(
    {
      contentTypes: t.Optional(
        t.Array(
          t.Object(
            {
              configurationSchemaSets: t.Optional(
                t.Array(
                  t.Object(
                    {
                      configurations: t.Optional(
                        t.Array(
                          t.Object(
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
                      name: t.Optional(t.String({ description: 'Name of the Content Type tab.' })),
                    },
                    { description: 'Object with data about a specific Content Type tab.' },
                  ),
                  {
                    description:
                      'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                  },
                ),
              ),
              id: t.Optional(
                t.String({
                  description: 'Content Type identifier specified in the FastStore project.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Content Type name specified in the FastStore project.' }),
              ),
            },
            { description: 'Object with data of a specific Content Type.' },
          ),
          { description: 'Array with data of each Content Type.' },
        ),
      ),
    },
    { title: '', description: '' },
  ),
  GetPagesbyContentTypeParams: t.Object({
    builderId: t.String({ example: 'faststore' }),
    'content-type': t.String({ example: 'plp' }),
  }),
  GetPagesbyContentTypeQuery: t.Object({
    versionId: t.Optional(t.String({ example: 'e7263fc8-bc68-4052-9e25-dd5a2572d3bb' })),
    releaseId: t.Optional(t.String({ example: '6196c277c6dce15f9709a2a7' })),
    'filters[{field}]': t.Optional(t.String({ example: 'published' })),
  }),
  GetPagesbyContentTypeResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.Optional(
                t.String({
                  description: 'Document ID presented in the URL path of a CMS preview.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Name of the page created via the CMS interface.' }),
              ),
              parameters: t.Optional(
                t.Object(
                  {},
                  {
                    description:
                      'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object(
                    {
                      data: t.Optional(
                        t.Object(
                          {},
                          {
                            description:
                              'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                          },
                        ),
                      ),
                      id: t.Optional(t.String({ description: 'Section ID.' })),
                      name: t.Optional(t.String({ description: 'Section name.' })),
                    },
                    { description: 'Object with data about a specific section.' },
                  ),
                  { description: 'Sections that compose the page.' },
                ),
              ),
              status: t.Optional(t.String({ description: 'Current status of the page.' })),
              type: t.Optional(
                t.String({
                  description: 'Name of the Content Type defined in the FastStore project.',
                }),
              ),
              versionId: t.Optional(t.String({ description: 'Version ID.' })),
              versionStatus: t.Optional(t.String({ description: 'Version status.' })),
            },
            { description: 'Object with data from a specific page.' },
          ),
          { description: 'Array with data from all pages of the given Content Type.' },
        ),
      ),
      hasNextPage: t.Optional(
        t.Boolean({ description: 'Indicates if there are more items to fetch.' }),
      ),
      totalItems: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of results.' }),
      ),
    },
    { description: '' },
  ),
  GetCMSpageParams: t.Object({
    builderId: t.String({ example: 'faststore' }),
    'content-type': t.String({ example: 'plp' }),
    'document-id': t.String({ example: '5af643b5-9a6d-48f2-9b34-919dd762c908' }),
  }),
  GetCMSpageQuery: t.Object({
    versionId: t.Optional(t.String({ example: 'e7263fc8-bc68-4052-9e25-dd5a2572d3bb' })),
    releaseId: t.Optional(t.String({ example: '6196c277c6dce15f9709a2a7' })),
  }),
  GetCMSpageResponse200: t.Object(
    {
      id: t.String({ description: 'Document ID.' }),
      name: t.String({ description: 'Name of the page created in the CMS app.' }),
      sections: t.Optional(
        t.Array(
          t.Object(
            {
              data: t.Object(
                {},
                {
                  description:
                    'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                },
              ),
              id: t.String({ description: 'Section ID.' }),
              name: t.String({ description: 'Section name.' }),
            },
            { description: 'Object with data about a specific section.' },
          ),
          { description: 'Sections that compose the page.' },
        ),
      ),
      status: t.String({ description: 'Current status of the page.' }),
      type: t.String({ description: 'Name of the Content Type defined in the FastStore project.' }),
      versionId: t.Optional(t.String({ description: 'Version ID.' })),
      versionStatus: t.Optional(t.String({ description: 'Version status' })),
    },
    {
      example: {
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
      title: '',
      description: 'Object containing the data related to a specific page.',
    },
  ),
} as const

export type VModel = { [k in keyof typeof VModel]: UnwrapSchema<(typeof VModel)[k]> }
