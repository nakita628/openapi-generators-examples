import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AutocompleteSearchSuggestionsSchema = Type.Object(
  {
    searches: Type.Optional(
      Type.Array(
        Type.Object({
          attributes: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  key: Type.Optional(Type.String({ description: 'Facet key.' })),
                  labelKey: Type.Optional(
                    Type.String({ description: 'Human-readable format of the facet key.' }),
                  ),
                  labelValue: Type.Optional(
                    Type.String({ description: 'Human-readable format of the facet value.' }),
                  ),
                  value: Type.Optional(Type.String({ description: 'Facet value.' })),
                }),
                { description: 'List of facets in which the term can be searched.' },
              ),
              Type.Null(),
            ]),
          ),
          count: Type.Optional(
            Type.Number({ description: 'Number of times the term was searched.' }),
          ),
          term: Type.Optional(Type.String({ description: 'Search term.' })),
        }),
        { description: 'List of suggested facets and terms.' },
      ),
    ),
  },
  {
    ref: 'AutocompleteSearchSuggestions',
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
  },
)

export type AutocompleteSearchSuggestions = Static<typeof AutocompleteSearchSuggestionsSchema>

export const BannersSchema = Type.Object(
  {
    banners: Type.Optional(
      Type.Array(
        Type.Object({
          area: Type.Optional(Type.String({ description: 'Banner area.' })),
          html: Type.Optional(Type.String({ description: 'Banner HTML.' })),
          id: Type.Optional(Type.String({ description: 'Banner id.' })),
          name: Type.Optional(Type.String({ description: 'Banner name.' })),
        }),
      ),
    ),
  },
  { ref: 'Banners' },
)

export type Banners = Static<typeof BannersSchema>

export const CorrectionSchema = Type.Object(
  {
    correction: Type.Optional(
      Type.Object(
        {
          correction: Type.Optional(
            Type.Boolean({
              description:
                'Whether the API was able to suggest a correction (`true`) or not (`false`).',
            }),
          ),
          highlighted: Type.Optional(
            Type.String({
              description:
                'The same as `text`, but it highlights the corrected word. Useful when there is more than one word.',
            }),
          ),
          misspelled: Type.Optional(
            Type.Boolean({
              description: 'Whether the term was misspelled (`true`) or not (`false`).',
            }),
          ),
          text: Type.Optional(
            Type.String({
              description:
                'The corrected term. If the API was not able to correct the term, it will show the original search term.',
            }),
          ),
        },
        {
          description:
            'Object that indicates if the term was misspelled and suggests a possible correction.',
        },
      ),
    ),
  },
  {
    ref: 'Correction',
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
  },
)

export type Correction = Static<typeof CorrectionSchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.String({ description: 'Error message' }),
    stack: Type.String({ description: 'Error stack trace' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FacetsSchema = Type.Object(
  {
    breadcrumb: Type.Optional(
      Type.Array(
        Type.Object({
          href: Type.Optional(Type.String({ description: 'Query link.' })),
          name: Type.Optional(
            Type.String({ description: 'Human-readable format of the facet key.' }),
          ),
        }),
        { description: 'Generated breadcrumb for the given query.' },
      ),
    ),
    facets: Type.Optional(
      Type.Array(
        Type.Object({
          hidden: Type.Optional(
            Type.Boolean({
              description:
                'Whether the client-side should hide the facet (`true`) or not (`false`)',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Human-readable format of the facet key.' }),
          ),
          quantity: Type.Optional(Type.Number({ description: 'Number of possible values.' })),
          type: Type.Optional(
            Type.Union([Type.Literal('TEXT'), Type.Literal('PRICERANGE')], {
              description:
                'Facet type\n - `TEXT` - The value is a simple text.\n - `PRICERANGE` - The value contains the property `range` representing the minimum and the maximum price for the query.\n',
            }),
          ),
          values: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'Value id' })),
                key: Type.Optional(Type.String({ description: 'Facet key.' })),
                name: Type.Optional(
                  Type.String({ description: 'Human-readable format of the facet value' }),
                ),
                quantity: Type.Optional(
                  Type.Number({ description: 'Number of resulting products.' }),
                ),
                selected: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the value is selected (`true`) or not (`false`).',
                  }),
                ),
                value: Type.Optional(Type.String({ description: 'Facet value.' })),
              }),
              { description: 'Possible values.' },
            ),
          ),
        }),
        { description: 'List of facets' },
      ),
    ),
    queryArgs: Type.Optional(
      Type.Object(
        {
          query: Type.Optional(Type.String({ description: 'Search term used in the query.' })),
          selectedFacets: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(Type.String({ description: 'facet key.' })),
                value: Type.Optional(Type.String({ description: 'facet value.' })),
              }),
              { description: 'Facets used in the query.' },
            ),
          ),
        },
        { description: 'Term and facets used in the query' },
      ),
    ),
    sampling: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether there was sampling in the aggregation of facets or not. In search results that have many products, only the first 30000 will be aggregated to avoid performance issues.',
      }),
    ),
  },
  { ref: 'Facets' },
)

export type Facets = Static<typeof FacetsSchema>

export const ProductSearchSchema = Type.Object(
  {
    correction: Type.Optional(
      Type.Object(
        {
          misspelled: Type.Optional(
            Type.Boolean({
              description: 'Whether the term is misspelled (`true`) or not (`false`).',
            }),
          ),
        },
        { description: 'Object with information of misspelled terms.' },
      ),
    ),
    fuzzy: Type.Optional(
      Type.String({
        description:
          'Indicates how the search engine corrected the misspelled word by using fuzzy logic. It can be a number representing the max number of misspelled letters, or the string `auto` suggesting that the search-engine should set this value by itself.',
      }),
    ),
    operator: Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], {
        description:
          'Indicates how the search-engine dealt with the fullText when there is more than one word.\n * `and` - It means that the products contains all the words in the query.\n * `or` - It means that the results will contain at least one word from the original search query. If `and` was not possible, `or` will be the fallback.',
      }),
    ),
    products: Type.Optional(Type.Array(Type.Object({}), { description: 'List of products' })),
    recordsFiltered: Type.Optional(Type.Number({ description: 'Total number of products.' })),
    translated: Type.Optional(
      Type.Boolean({
        description:
          'Whether the list of products was translated by the IS (`true`) or not (`false`).',
      }),
    ),
  },
  {
    ref: 'ProductSearch',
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
  },
)

export type ProductSearch = Static<typeof ProductSearchSchema>

export const SearchSuggestionsSchema = Type.Object(
  {
    searches: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(
            Type.Number({ description: 'Number of times the term was searched.' }),
          ),
          term: Type.Optional(Type.String({ description: 'Search term.' })),
        }),
        { description: 'List of suggested terms.' },
      ),
    ),
  },
  {
    ref: 'SearchSuggestions',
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
  },
)

export type SearchSuggestions = Static<typeof SearchSuggestionsSchema>

export const TopSearchesSchema = Type.Object(
  {
    searches: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(
            Type.Number({ description: 'Number of times the term was searched.' }),
          ),
          term: Type.Optional(Type.String({ description: 'Search term.' })),
        }),
        { minItems: 10, maxItems: 10, description: 'A list of the 10 most searched terms.' },
      ),
    ),
  },
  {
    ref: 'TopSearches',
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
  },
)

export type TopSearches = Static<typeof TopSearchesSchema>

export const FacetsPathParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Union([Type.String({ default: '/' }), Type.Null()]))),
)
export const FuzzyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HideUnavailableItemsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const LocaleParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const OperatorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('and'), Type.Literal('or')])),
)
export const QueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
