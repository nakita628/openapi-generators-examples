import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AutocompleteSearchSuggestionsSchema = z
  .object({
    searches: z
      .array(
        z.object({
          attributes: z
            .array(
              z.object({
                key: z.string().meta({ description: 'Facet key.' }).exactOptional(),
                labelKey: z
                  .string()
                  .meta({ description: 'Human-readable format of the facet key.' })
                  .exactOptional(),
                labelValue: z
                  .string()
                  .meta({ description: 'Human-readable format of the facet value.' })
                  .exactOptional(),
                value: z.string().meta({ description: 'Facet value.' }).exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'List of facets in which the term can be searched.' })
            .exactOptional(),
          count: z
            .number()
            .meta({ description: 'Number of times the term was searched.' })
            .exactOptional(),
          term: z.string().meta({ description: 'Search term.' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of suggested facets and terms.' })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type AutocompleteSearchSuggestions = z.infer<typeof AutocompleteSearchSuggestionsSchema>

export const BannersSchema = z.object({
  banners: z
    .array(
      z.object({
        area: z.string().meta({ description: 'Banner area.' }).exactOptional(),
        html: z.string().meta({ description: 'Banner HTML.' }).exactOptional(),
        id: z.string().meta({ description: 'Banner id.' }).exactOptional(),
        name: z.string().meta({ description: 'Banner name.' }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Banners = z.infer<typeof BannersSchema>

export const CorrectionSchema = z
  .object({
    correction: z
      .object({
        correction: z
          .boolean()
          .meta({
            description:
              'Whether the API was able to suggest a correction (`true`) or not (`false`).',
          })
          .exactOptional(),
        highlighted: z
          .string()
          .meta({
            description:
              'The same as `text`, but it highlights the corrected word. Useful when there is more than one word.',
          })
          .exactOptional(),
        misspelled: z
          .boolean()
          .meta({ description: 'Whether the term was misspelled (`true`) or not (`false`).' })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The corrected term. If the API was not able to correct the term, it will show the original search term.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Object that indicates if the term was misspelled and suggests a possible correction.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type Correction = z.infer<typeof CorrectionSchema>

export const ErrorSchema = z.object({
  message: z.string().meta({ description: 'Error message' }),
  stack: z.string().meta({ description: 'Error stack trace' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const FacetsSchema = z.object({
  breadcrumb: z
    .array(
      z.object({
        href: z.string().meta({ description: 'Query link.' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Human-readable format of the facet key.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Generated breadcrumb for the given query.' })
    .exactOptional(),
  facets: z
    .array(
      z.object({
        hidden: z
          .boolean()
          .meta({
            description: 'Whether the client-side should hide the facet (`true`) or not (`false`)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Human-readable format of the facet key.' })
          .exactOptional(),
        quantity: z.number().meta({ description: 'Number of possible values.' }).exactOptional(),
        type: z
          .enum(['TEXT', 'PRICERANGE'])
          .meta({
            description:
              'Facet type\n - `TEXT` - The value is a simple text.\n - `PRICERANGE` - The value contains the property `range` representing the minimum and the maximum price for the query.\n',
          })
          .exactOptional(),
        values: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Value id' }).exactOptional(),
              key: z.string().meta({ description: 'Facet key.' }).exactOptional(),
              name: z
                .string()
                .meta({ description: 'Human-readable format of the facet value' })
                .exactOptional(),
              quantity: z
                .number()
                .meta({ description: 'Number of resulting products.' })
                .exactOptional(),
              selected: z
                .boolean()
                .meta({ description: 'Whether the value is selected (`true`) or not (`false`).' })
                .exactOptional(),
              value: z.string().meta({ description: 'Facet value.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Possible values.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of facets' })
    .exactOptional(),
  queryArgs: z
    .object({
      query: z.string().meta({ description: 'Search term used in the query.' }).exactOptional(),
      selectedFacets: z
        .array(
          z.object({
            key: z.string().meta({ description: 'facet key.' }).exactOptional(),
            value: z.string().meta({ description: 'facet value.' }).exactOptional(),
          }),
        )
        .meta({ description: 'Facets used in the query.' })
        .exactOptional(),
    })
    .meta({ description: 'Term and facets used in the query' })
    .exactOptional(),
  sampling: z
    .boolean()
    .meta({
      description:
        'Indicates whether there was sampling in the aggregation of facets or not. In search results that have many products, only the first 30000 will be aggregated to avoid performance issues.',
    })
    .exactOptional(),
})

export type Facets = z.infer<typeof FacetsSchema>

export const ProductSearchSchema = z
  .object({
    correction: z
      .object({
        misspelled: z
          .boolean()
          .meta({ description: 'Whether the term is misspelled (`true`) or not (`false`).' })
          .exactOptional(),
      })
      .meta({ description: 'Object with information of misspelled terms.' })
      .exactOptional(),
    fuzzy: z
      .string()
      .meta({
        description:
          'Indicates how the search engine corrected the misspelled word by using fuzzy logic. It can be a number representing the max number of misspelled letters, or the string `auto` suggesting that the search-engine should set this value by itself.',
      })
      .exactOptional(),
    operator: z
      .enum(['and', 'or'])
      .meta({
        description:
          'Indicates how the search-engine dealt with the fullText when there is more than one word.\n * `and` - It means that the products contains all the words in the query.\n * `or` - It means that the results will contain at least one word from the original search query. If `and` was not possible, `or` will be the fallback.',
      })
      .exactOptional(),
    products: z.array(z.object({})).meta({ description: 'List of products' }).exactOptional(),
    recordsFiltered: z.number().meta({ description: 'Total number of products.' }).exactOptional(),
    translated: z
      .boolean()
      .meta({
        description:
          'Whether the list of products was translated by the IS (`true`) or not (`false`).',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type ProductSearch = z.infer<typeof ProductSearchSchema>

export const SearchSuggestionsSchema = z
  .object({
    searches: z
      .array(
        z.object({
          count: z
            .number()
            .meta({ description: 'Number of times the term was searched.' })
            .exactOptional(),
          term: z.string().meta({ description: 'Search term.' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of suggested terms.' })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type SearchSuggestions = z.infer<typeof SearchSuggestionsSchema>

export const TopSearchesSchema = z
  .object({
    searches: z
      .array(
        z.object({
          count: z
            .number()
            .meta({ description: 'Number of times the term was searched.' })
            .exactOptional(),
          term: z.string().meta({ description: 'Search term.' }).exactOptional(),
        }),
      )
      .length(10)
      .meta({ description: 'A list of the 10 most searched terms.' })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type TopSearches = z.infer<typeof TopSearchesSchema>

export const FacetsPathParamsSchema = z.string().nullable().default('/')
export const FuzzyParamsSchema = z.string()
export const HideUnavailableItemsParamsSchema = z.stringbool().default(false)
export const LocaleParamsSchema = z.string().nullable()
export const OperatorParamsSchema = z.enum(['and', 'or'])
export const QueryParamsSchema = z.string()

export const getAutocompleteSuggestionsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    locale: z.string().nullable().exactOptional(),
  }),
  response: AutocompleteSearchSuggestionsSchema,
})

export const getBannersFacetsHandler = defineHandler({
  param: z.object({ facets: z.string().nullable().default('/') }),
  query: z.object({
    query: z.string().exactOptional(),
    locale: z.string().nullable().exactOptional(),
  }),
  response: BannersSchema,
})

export const getCorrectionSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    locale: z.string().nullable().exactOptional(),
  }),
  response: CorrectionSchema,
})

export const getFacetsFacetsHandler = defineHandler({
  param: z.object({ facets: z.string().nullable().default('/') }),
  query: z.object({
    query: z.string().exactOptional(),
    locale: z.string().nullable().exactOptional(),
    hideUnavailableItems: z.stringbool().default(false).exactOptional(),
  }),
  response: FacetsSchema,
})

export const getProductSearchFacetsHandler = defineHandler({
  param: z.object({ facets: z.string().nullable().default('/') }),
  query: z.object({
    query: z.string().exactOptional(),
    simulationBehavior: z
      .enum(['default', 'skip', 'only1P'])
      .nullable()
      .default('default')
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .default(24),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .default(1),
      )
      .exactOptional(),
    sort: z
      .enum([
        'price:desc',
        'price:asc',
        'orders:desc',
        'name:desc',
        'name:asc',
        'release:desc',
        'discount:desc',
      ])
      .nullable()
      .exactOptional(),
    locale: z.string().nullable().exactOptional(),
    hideUnavailableItems: z.stringbool().default(false).exactOptional(),
  }),
  response: ProductSearchSchema,
})

export const getSearchSuggestionsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    locale: z.string().nullable().exactOptional(),
  }),
  response: SearchSuggestionsSchema,
})

export const getTopSearchesHandler = defineHandler({
  query: z.object({ locale: z.string().nullable().exactOptional() }),
  response: TopSearchesSchema,
})
