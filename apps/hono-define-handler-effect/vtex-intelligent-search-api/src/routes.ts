import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AutocompleteSearchSuggestionsSchema = Schema.Struct({
  searches: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        attributes: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String.annotate({ description: 'Facet key.' })),
                labelKey: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Human-readable format of the facet key.',
                  }),
                ),
                labelValue: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Human-readable format of the facet value.',
                  }),
                ),
                value: Schema.optionalKey(Schema.String.annotate({ description: 'Facet value.' })),
              }),
            ),
          ).annotate({ description: 'List of facets in which the term can be searched.' }),
        ),
        count: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of times the term was searched.' }),
        ),
        term: Schema.optionalKey(Schema.String.annotate({ description: 'Search term.' })),
      }),
    ).annotate({ description: 'List of suggested facets and terms.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      searches: [
        {
          attributes: [
            {
              key: 'departamento',
              labelKey: 'Departamento',
              labelValue: 'TVs e Vídeo',
              value: 'tvs-e-video',
            },
            { key: 'categoria', labelKey: 'Categoria', labelValue: 'TVs', value: 'tvs' },
            {
              key: 'subcategoria',
              labelKey: 'Subcategoria',
              labelValue: 'Receptor de Controle de Acesso',
              value: 'receptor-de-controle-de-acesso',
            },
          ],
          count: 28861,
          term: 'tv',
        },
        { count: 2308, term: 'smarth tv' },
        { count: 975, term: 'painel para tv' },
        { count: 589, term: 'rack tv' },
      ],
    },
  ],
})

export type AutocompleteSearchSuggestions = Schema.Schema.Type<
  typeof AutocompleteSearchSuggestionsSchema
>

export const BannersSchema = Schema.Struct({
  banners: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        area: Schema.optionalKey(Schema.String.annotate({ description: 'Banner area.' })),
        html: Schema.optionalKey(Schema.String.annotate({ description: 'Banner HTML.' })),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Banner id.' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Banner name.' })),
      }),
    ),
  ),
})

export type Banners = Schema.Schema.Type<typeof BannersSchema>

export const CorrectionSchema = Schema.Struct({
  correction: Schema.optionalKey(
    Schema.Struct({
      correction: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the API was able to suggest a correction (`true`) or not (`false`).',
        }),
      ),
      highlighted: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The same as `text`, but it highlights the corrected word. Useful when there is more than one word.',
        }),
      ),
      misspelled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the term was misspelled (`true`) or not (`false`).',
        }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The corrected term. If the API was not able to correct the term, it will show the original search term.',
        }),
      ),
    }).annotate({
      description:
        'Object that indicates if the term was misspelled and suggests a possible correction.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      correction: {
        correction: true,
        highlighted: 'mountain <em>bike</em>',
        misspelled: true,
        text: 'mountain bike',
      },
    },
  ],
})

export type Correction = Schema.Schema.Type<typeof CorrectionSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Error message' }),
  stack: Schema.String.annotate({ description: 'Error stack trace' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FacetsSchema = Schema.Struct({
  breadcrumb: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        href: Schema.optionalKey(Schema.String.annotate({ description: 'Query link.' })),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Human-readable format of the facet key.' }),
        ),
      }),
    ).annotate({ description: 'Generated breadcrumb for the given query.' }),
  ),
  facets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the client-side should hide the facet (`true`) or not (`false`)',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Human-readable format of the facet key.' }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of possible values.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['TEXT', 'PRICERANGE']).annotate({
            description:
              'Facet type\n - `TEXT` - The value is a simple text.\n - `PRICERANGE` - The value contains the property `range` representing the minimum and the maximum price for the query.\n',
          }),
        ),
        values: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'Value id' })),
              key: Schema.optionalKey(Schema.String.annotate({ description: 'Facet key.' })),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Human-readable format of the facet value' }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of resulting products.' }),
              ),
              selected: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the value is selected (`true`) or not (`false`).',
                }),
              ),
              value: Schema.optionalKey(Schema.String.annotate({ description: 'Facet value.' })),
            }),
          ).annotate({ description: 'Possible values.' }),
        ),
      }),
    ).annotate({ description: 'List of facets' }),
  ),
  queryArgs: Schema.optionalKey(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.annotate({ description: 'Search term used in the query.' }),
      ),
      selectedFacets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(Schema.String.annotate({ description: 'facet key.' })),
            value: Schema.optionalKey(Schema.String.annotate({ description: 'facet value.' })),
          }),
        ).annotate({ description: 'Facets used in the query.' }),
      ),
    }).annotate({ description: 'Term and facets used in the query' }),
  ),
  sampling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether there was sampling in the aggregation of facets or not. In search results that have many products, only the first 30000 will be aggregated to avoid performance issues.',
    }),
  ),
})

export type Facets = Schema.Schema.Type<typeof FacetsSchema>

export const ProductSearchSchema = Schema.Struct({
  correction: Schema.optionalKey(
    Schema.Struct({
      misspelled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the term is misspelled (`true`) or not (`false`).',
        }),
      ),
    }).annotate({ description: 'Object with information of misspelled terms.' }),
  ),
  fuzzy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates how the search engine corrected the misspelled word by using fuzzy logic. It can be a number representing the max number of misspelled letters, or the string `auto` suggesting that the search-engine should set this value by itself.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['and', 'or']).annotate({
      description:
        'Indicates how the search-engine dealt with the fullText when there is more than one word.\n * `and` - It means that the products contains all the words in the query.\n * `or` - It means that the results will contain at least one word from the original search query. If `and` was not possible, `or` will be the fallback.',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'List of products' }),
  ),
  recordsFiltered: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of products.' }),
  ),
  translated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the list of products was translated by the IS (`true`) or not (`false`).',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      correction: { misspelled: false },
      fuzzy: '0',
      operator: 'and',
      products: [
        {
          brand: 'Sony',
          brandId: 2000005,
          cacheId: 'sp-2000003',
          categories: ['/Home & Decor/'],
          categoriesIds: ['/40/'],
          categoryId: '40',
          clusterHighlights: [{ id: '1970', name: 'Summer' }],
          description:
            'With this beautiful design piece you will never miss an appointment anymore. Yay.',
          items: [
            {
              attachments: [],
              complementName: '',
              ean: '16001',
              images: [
                {
                  cacheId: '155484',
                  imageId: '155484',
                  imageLabel: '',
                  imageTag: '',
                  imageText: '',
                  imageUrl:
                    'https://storecomponents.vtexassets.com/arquivos/ids/155484/Frame.jpg?v=636793817478300000',
                },
                {
                  cacheId: '155485',
                  imageId: '155485',
                  imageLabel: '',
                  imageTag: '',
                  imageText: '',
                  imageUrl:
                    'https://storecomponents.vtexassets.com/arquivos/ids/155485/Frame-1.jpg?v=636793817642000000',
                },
                {
                  cacheId: '155486',
                  imageId: '155486',
                  imageLabel: '',
                  imageTag: '',
                  imageText: '',
                  imageUrl:
                    'https://storecomponents.vtexassets.com/arquivos/ids/155486/Frame-2.jpg?v=636793817785530000',
                },
              ],
              isKit: false,
              itemId: '2000534',
              measurementUnit: 'un',
              modalType: '',
              name: '1',
              nameComplete: 'Top Wood Clock 1',
              referenceId: [{ Key: 'RefId', Value: '16001' }],
              sellers: [
                {
                  addToCartLink: '',
                  commertialOffer: {
                    AvailableQuantity: 10000,
                    BuyTogether: [],
                    CacheVersionUsedToCallCheckout: '',
                    DeliverySlaSamples: [],
                    DeliverySlaSamplesPerRegion: {},
                    GetInfoErrorMessage: null,
                    GiftSkuIds: [],
                    Installments: [
                      {
                        InterestRate: 0,
                        Name: 'American Express à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'American Express',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa 2 vezes sem juros',
                        NumberOfInstallments: 2,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 98.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa 3 vezes sem juros',
                        NumberOfInstallments: 3,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 65.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa 4 vezes sem juros',
                        NumberOfInstallments: 4,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 49.49,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa 5 vezes sem juros',
                        NumberOfInstallments: 5,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 39.59,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa 6 vezes sem juros',
                        NumberOfInstallments: 6,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 32.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Diners à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Diners',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 100,
                        Name: 'Diners 2 vezes com juros',
                        NumberOfInstallments: 2,
                        PaymentSystemName: 'Diners',
                        TotalValuePlusInterestRate: 200.96,
                        Value: 100.48,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Mastercard à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Mastercard',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Boleto Bancário à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Boleto Bancário',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Vale à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Vale',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Promissory à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Promissory',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Customer Credit à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Customer Credit 2 vezes sem juros',
                        NumberOfInstallments: 2,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 98.99,
                      },
                      {
                        InterestRate: 100,
                        Name: 'Customer Credit 3 vezes com juros',
                        NumberOfInstallments: 3,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 203.91,
                        Value: 67.97,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Free à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Free',
                        TotalValuePlusInterestRate: 197.99,
                        Value: 197.99,
                      },
                    ],
                    ItemMetadataAttachment: [],
                    ListPrice: 197.99,
                    Price: 197.99,
                    PriceValidUntil: '2023-04-01T13:13:20Z',
                    PriceWithoutDiscount: 197.99,
                    RewardValue: 0,
                    Tax: 0,
                    discountHighlights: [],
                    spotPrice: 197.99,
                    taxPercentage: 0,
                    teasers: [
                      {
                        conditions: {
                          minimumQuantity: 0,
                          parameters: [{ name: 'PaymentMethodId', value: '6' }],
                        },
                        effects: { parameters: [{ name: 'PercentualDiscount', value: '8.0' }] },
                        name: '8% Boleto',
                      },
                    ],
                  },
                  sellerDefault: true,
                  sellerId: '1',
                  sellerName: 'VTEX',
                },
              ],
              unitMultiplier: 1,
              variations: [],
              videos: [],
            },
          ],
          link: '/wood-clock/p',
          linkText: 'wood-clock',
          origin: 'intelligent-search',
          priceRange: {
            listPrice: { highPrice: 197.99, lowPrice: 197.99 },
            sellingPrice: { highPrice: 197.99, lowPrice: 197.99 },
          },
          productClusters: [{ id: '1970', name: 'Summer' }],
          productId: '2000003',
          productName: 'Top Wood Clock',
          productReference: 'clock120',
          properties: [{ name: 'sellerId', originalName: 'sellerId', values: ['1'] }],
          skuSpecifications: [],
          specificationGroups: [
            {
              name: 'allSpecifications',
              originalName: 'allSpecifications',
              specifications: [{ name: 'sellerId', originalName: 'sellerId', values: ['1'] }],
            },
          ],
        },
        {
          brand: 'Sony',
          brandId: 2000005,
          cacheId: 'sp-2000214',
          categories: ['/Home & Decor/'],
          categoriesIds: ['/40/'],
          categoryId: '40',
          clusterHighlights: [],
          description: '',
          items: [
            {
              attachments: [],
              complementName: '',
              ean: '2398428937489',
              images: [
                {
                  cacheId: '155675',
                  imageId: '155675',
                  imageLabel: 'vtex',
                  imageTag: '',
                  imageText: 'vtex',
                  imageUrl:
                    'https://storecomponents.vtexassets.com/arquivos/ids/155675/vtex.jpg?v=637655270451200000',
                },
              ],
              isKit: false,
              itemId: '310124211',
              measurementUnit: 'un',
              modalType: '',
              name: 'kevin1sku',
              nameComplete: 'kevin1sku',
              referenceId: [{ Key: 'RefId', Value: '2983678w63478' }],
              sellers: [
                {
                  addToCartLink: '',
                  commertialOffer: {
                    AvailableQuantity: 10000,
                    BuyTogether: [],
                    CacheVersionUsedToCallCheckout: '',
                    DeliverySlaSamples: [],
                    DeliverySlaSamplesPerRegion: {},
                    GetInfoErrorMessage: null,
                    GiftSkuIds: [],
                    Installments: [
                      {
                        InterestRate: 0,
                        Name: 'American Express à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'American Express',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Visa à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Visa',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Diners à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Diners',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Mastercard à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Mastercard',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Boleto Bancário à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Boleto Bancário',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Vale à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Vale',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Promissory à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Promissory',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Customer Credit à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Customer Credit 2 vezes sem juros',
                        NumberOfInstallments: 2,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 10,
                        Value: 5,
                      },
                      {
                        InterestRate: 100,
                        Name: 'Customer Credit 3 vezes com juros',
                        NumberOfInstallments: 3,
                        PaymentSystemName: 'Customer Credit',
                        TotalValuePlusInterestRate: 10.29,
                        Value: 3.43,
                      },
                      {
                        InterestRate: 0,
                        Name: 'Free à vista',
                        NumberOfInstallments: 1,
                        PaymentSystemName: 'Free',
                        TotalValuePlusInterestRate: 10,
                        Value: 10,
                      },
                    ],
                    ItemMetadataAttachment: [],
                    ListPrice: 10,
                    Price: 10,
                    PriceValidUntil: '2023-04-01T13:13:20Z',
                    PriceWithoutDiscount: 10,
                    RewardValue: 0,
                    Tax: 0,
                    discountHighlights: [],
                    spotPrice: 10,
                    taxPercentage: 0,
                    teasers: [
                      {
                        conditions: {
                          minimumQuantity: 0,
                          parameters: [{ name: 'PaymentMethodId', value: '6' }],
                        },
                        effects: { parameters: [{ name: 'PercentualDiscount', value: '8.0' }] },
                        name: '8% Boleto',
                      },
                    ],
                  },
                  sellerDefault: true,
                  sellerId: '1',
                  sellerName: 'VTEX',
                },
              ],
              unitMultiplier: 1,
              variations: [],
              videos: [],
            },
          ],
          link: '/kevin1-lkn/p',
          linkText: 'kevin1-lkn',
          origin: 'intelligent-search',
          priceRange: {
            listPrice: { highPrice: 10, lowPrice: 10 },
            sellingPrice: { highPrice: 10, lowPrice: 10 },
          },
          productClusters: [],
          productId: '2000214',
          productName: 'kevin1',
          properties: [{ name: 'sellerId', originalName: 'sellerId', values: ['1'] }],
          skuSpecifications: [],
          specificationGroups: [
            {
              name: 'allSpecifications',
              originalName: 'allSpecifications',
              specifications: [{ name: 'sellerId', originalName: 'sellerId', values: ['1'] }],
            },
          ],
        },
      ],
      recordsFiltered: 5,
      translated: false,
    },
  ],
})

export type ProductSearch = Schema.Schema.Type<typeof ProductSearchSchema>

export const SearchSuggestionsSchema = Schema.Struct({
  searches: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of times the term was searched.' }),
        ),
        term: Schema.optionalKey(Schema.String.annotate({ description: 'Search term.' })),
      }),
    ).annotate({ description: 'List of suggested terms.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      searches: [
        { count: 66, term: 'mountain bike' },
        { count: 121, term: 'bike helmet' },
        { count: 78, term: 'electric bike' },
        { count: 161, term: 'bike rack' },
        { count: 28, term: 'road bike' },
      ],
    },
  ],
})

export type SearchSuggestions = Schema.Schema.Type<typeof SearchSuggestionsSchema>

export const TopSearchesSchema = Schema.Struct({
  searches: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of times the term was searched.' }),
        ),
        term: Schema.optionalKey(Schema.String.annotate({ description: 'Search term.' })),
      }),
    )
      .check(Schema.isBetweenLength(10, 10))
      .annotate({ description: 'A list of the 10 most searched terms.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      searches: [
        { count: 14, term: 'home' },
        { count: 10, term: 'shirt' },
        { count: 9, term: 'top' },
        { count: 6, term: 'tops' },
        { count: 5, term: 'camera' },
        { count: 5, term: 'kit' },
        { count: 2, term: 'work shirt' },
        { count: 2, term: 'shirts' },
        { count: 2, term: 'clothing' },
        { count: 1, term: 'classic shoes' },
      ],
    },
  ],
})

export type TopSearches = Schema.Schema.Type<typeof TopSearchesSchema>

export const FacetsPathParamsSchema = Schema.NullOr(Schema.String).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('/')),
)
export const FuzzyParamsSchema = Schema.String
export const HideUnavailableItemsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const LocaleParamsSchema = Schema.NullOr(Schema.String)
export const OperatorParamsSchema = Schema.Literals(['and', 'or'])
export const QueryParamsSchema = Schema.String

export const getAutocompleteSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutocompleteSearchSuggestionsSchema),
})

export const getBannersFacetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      facets: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('/')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BannersSchema),
})

export const getCorrectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(CorrectionSchema),
})

export const getFacetsFacetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      facets: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('/')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      hideUnavailableItems: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacetsSchema),
})

export const getProductSearchFacetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      facets: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('/')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      simulationBehavior: Schema.NullOr(Schema.Literals(['default', 'skip', 'only1P'])).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ),
      count: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
      page: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      sort: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
            'price:desc',
            'price:asc',
            'orders:desc',
            'name:desc',
            'name:asc',
            'release:desc',
            'discount:desc',
          ]),
        ),
      ),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      hideUnavailableItems: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSearchSchema),
})

export const getSearchSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchSuggestionsSchema),
})

export const getTopSearchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ locale: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(TopSearchesSchema),
})
