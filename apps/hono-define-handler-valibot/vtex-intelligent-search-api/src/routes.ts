import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AutocompleteSearchSuggestionsSchema = v.pipe(
  v.partial(
    v.object({
      searches: v.pipe(
        v.array(
          v.partial(
            v.object({
              attributes: v.pipe(
                v.nullable(
                  v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(v.string(), v.description('Facet key.')),
                        labelKey: v.pipe(
                          v.string(),
                          v.description('Human-readable format of the facet key.'),
                        ),
                        labelValue: v.pipe(
                          v.string(),
                          v.description('Human-readable format of the facet value.'),
                        ),
                        value: v.pipe(v.string(), v.description('Facet value.')),
                      }),
                    ),
                  ),
                ),
                v.description('List of facets in which the term can be searched.'),
              ),
              count: v.pipe(v.number(), v.description('Number of times the term was searched.')),
              term: v.pipe(v.string(), v.description('Search term.')),
            }),
          ),
        ),
        v.description('List of suggested facets and terms.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type AutocompleteSearchSuggestions = v.InferOutput<
  typeof AutocompleteSearchSuggestionsSchema
>

export const BannersSchema = v.partial(
  v.object({
    banners: v.array(
      v.partial(
        v.object({
          area: v.pipe(v.string(), v.description('Banner area.')),
          html: v.pipe(v.string(), v.description('Banner HTML.')),
          id: v.pipe(v.string(), v.description('Banner id.')),
          name: v.pipe(v.string(), v.description('Banner name.')),
        }),
      ),
    ),
  }),
)

export type Banners = v.InferOutput<typeof BannersSchema>

export const CorrectionSchema = v.pipe(
  v.partial(
    v.object({
      correction: v.pipe(
        v.partial(
          v.object({
            correction: v.pipe(
              v.boolean(),
              v.description(
                'Whether the API was able to suggest a correction (`true`) or not (`false`).',
              ),
            ),
            highlighted: v.pipe(
              v.string(),
              v.description(
                'The same as `text`, but it highlights the corrected word. Useful when there is more than one word.',
              ),
            ),
            misspelled: v.pipe(
              v.boolean(),
              v.description('Whether the term was misspelled (`true`) or not (`false`).'),
            ),
            text: v.pipe(
              v.string(),
              v.description(
                'The corrected term. If the API was not able to correct the term, it will show the original search term.',
              ),
            ),
          }),
        ),
        v.description(
          'Object that indicates if the term was misspelled and suggests a possible correction.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Correction = v.InferOutput<typeof CorrectionSchema>

export const ErrorSchema = v.object({
  message: v.pipe(v.string(), v.description('Error message')),
  stack: v.pipe(v.string(), v.description('Error stack trace')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const FacetsSchema = v.partial(
  v.object({
    breadcrumb: v.pipe(
      v.array(
        v.partial(
          v.object({
            href: v.pipe(v.string(), v.description('Query link.')),
            name: v.pipe(v.string(), v.description('Human-readable format of the facet key.')),
          }),
        ),
      ),
      v.description('Generated breadcrumb for the given query.'),
    ),
    facets: v.pipe(
      v.array(
        v.partial(
          v.object({
            hidden: v.pipe(
              v.boolean(),
              v.description(
                'Whether the client-side should hide the facet (`true`) or not (`false`)',
              ),
            ),
            name: v.pipe(v.string(), v.description('Human-readable format of the facet key.')),
            quantity: v.pipe(v.number(), v.description('Number of possible values.')),
            type: v.pipe(
              v.picklist(['TEXT', 'PRICERANGE']),
              v.description(
                'Facet type\n - `TEXT` - The value is a simple text.\n - `PRICERANGE` - The value contains the property `range` representing the minimum and the maximum price for the query.\n',
              ),
            ),
            values: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Value id')),
                    key: v.pipe(v.string(), v.description('Facet key.')),
                    name: v.pipe(
                      v.string(),
                      v.description('Human-readable format of the facet value'),
                    ),
                    quantity: v.pipe(v.number(), v.description('Number of resulting products.')),
                    selected: v.pipe(
                      v.boolean(),
                      v.description('Whether the value is selected (`true`) or not (`false`).'),
                    ),
                    value: v.pipe(v.string(), v.description('Facet value.')),
                  }),
                ),
              ),
              v.description('Possible values.'),
            ),
          }),
        ),
      ),
      v.description('List of facets'),
    ),
    queryArgs: v.pipe(
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.description('Search term used in the query.')),
          selectedFacets: v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.description('facet key.')),
                  value: v.pipe(v.string(), v.description('facet value.')),
                }),
              ),
            ),
            v.description('Facets used in the query.'),
          ),
        }),
      ),
      v.description('Term and facets used in the query'),
    ),
    sampling: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether there was sampling in the aggregation of facets or not. In search results that have many products, only the first 30000 will be aggregated to avoid performance issues.',
      ),
    ),
  }),
)

export type Facets = v.InferOutput<typeof FacetsSchema>

export const ProductSearchSchema = v.pipe(
  v.partial(
    v.object({
      correction: v.pipe(
        v.partial(
          v.object({
            misspelled: v.pipe(
              v.boolean(),
              v.description('Whether the term is misspelled (`true`) or not (`false`).'),
            ),
          }),
        ),
        v.description('Object with information of misspelled terms.'),
      ),
      fuzzy: v.pipe(
        v.string(),
        v.description(
          'Indicates how the search engine corrected the misspelled word by using fuzzy logic. It can be a number representing the max number of misspelled letters, or the string `auto` suggesting that the search-engine should set this value by itself.',
        ),
      ),
      operator: v.pipe(
        v.picklist(['and', 'or']),
        v.description(
          'Indicates how the search-engine dealt with the fullText when there is more than one word.\n * `and` - It means that the products contains all the words in the query.\n * `or` - It means that the results will contain at least one word from the original search query. If `and` was not possible, `or` will be the fallback.',
        ),
      ),
      products: v.pipe(v.array(v.object({})), v.description('List of products')),
      recordsFiltered: v.pipe(v.number(), v.description('Total number of products.')),
      translated: v.pipe(
        v.boolean(),
        v.description(
          'Whether the list of products was translated by the IS (`true`) or not (`false`).',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ProductSearch = v.InferOutput<typeof ProductSearchSchema>

export const SearchSuggestionsSchema = v.pipe(
  v.partial(
    v.object({
      searches: v.pipe(
        v.array(
          v.partial(
            v.object({
              count: v.pipe(v.number(), v.description('Number of times the term was searched.')),
              term: v.pipe(v.string(), v.description('Search term.')),
            }),
          ),
        ),
        v.description('List of suggested terms.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SearchSuggestions = v.InferOutput<typeof SearchSuggestionsSchema>

export const TopSearchesSchema = v.pipe(
  v.partial(
    v.object({
      searches: v.pipe(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                count: v.pipe(v.number(), v.description('Number of times the term was searched.')),
                term: v.pipe(v.string(), v.description('Search term.')),
              }),
            ),
          ),
          v.length(10),
        ),
        v.description('A list of the 10 most searched terms.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type TopSearches = v.InferOutput<typeof TopSearchesSchema>

export const FacetsPathParamsSchema = v.optional(v.nullable(v.string()), '/')
export const FuzzyParamsSchema = v.string()
export const HideUnavailableItemsParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const LocaleParamsSchema = v.nullable(v.string())
export const OperatorParamsSchema = v.picklist(['and', 'or'])
export const QueryParamsSchema = v.string()

export const getAutocompleteSuggestionsHandler = defineHandler({
  query: v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })),
  response: AutocompleteSearchSuggestionsSchema,
})

export const getBannersFacetsHandler = defineHandler({
  param: v.object({ facets: v.optional(v.nullable(v.string()), '/') }),
  query: v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })),
  response: BannersSchema,
})

export const getCorrectionSearchHandler = defineHandler({
  query: v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })),
  response: CorrectionSchema,
})

export const getFacetsFacetsHandler = defineHandler({
  param: v.object({ facets: v.optional(v.nullable(v.string()), '/') }),
  query: v.object({
    query: v.optional(v.string()),
    locale: v.optional(v.nullable(v.string())),
    hideUnavailableItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FacetsSchema,
})

export const getProductSearchFacetsHandler = defineHandler({
  param: v.object({ facets: v.optional(v.nullable(v.string()), '/') }),
  query: v.object({
    query: v.optional(v.string()),
    simulationBehavior: v.optional(
      v.nullable(v.picklist(['default', 'skip', 'only1P'])),
      'default',
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        '24',
      ),
      v.metadata({ default: 24 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(
      v.nullable(
        v.picklist([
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
    locale: v.optional(v.nullable(v.string())),
    hideUnavailableItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ProductSearchSchema,
})

export const getSearchSuggestionsHandler = defineHandler({
  query: v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })),
  response: SearchSuggestionsSchema,
})

export const getTopSearchesHandler = defineHandler({
  query: v.partial(v.object({ locale: v.nullable(v.string()) })),
  response: TopSearchesSchema,
})
