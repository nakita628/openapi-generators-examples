import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AutocompleteSearchSuggestionsSchema = type({
  'searches?': type(
    type({
      'attributes?': type(
        type(
          type({
            'key?': type('string').describe('Facet key.'),
            'labelKey?': type('string').describe('Human-readable format of the facet key.'),
            'labelValue?': type('string').describe('Human-readable format of the facet value.'),
            'value?': type('string').describe('Facet value.'),
          }),
        ).array(),
      )
        .or('null')
        .describe('List of facets in which the term can be searched.'),
      'count?': type('number').describe('Number of times the term was searched.'),
      'term?': type('string').describe('Search term.'),
    }),
  )
    .array()
    .describe('List of suggested facets and terms.'),
})

export type AutocompleteSearchSuggestions = typeof AutocompleteSearchSuggestionsSchema.infer

export const BannersSchema = type({
  'banners?': type(
    type({
      'area?': type('string').describe('Banner area.'),
      'html?': type('string').describe('Banner HTML.'),
      'id?': type('string').describe('Banner id.'),
      'name?': type('string').describe('Banner name.'),
    }),
  ).array(),
})

export type Banners = typeof BannersSchema.infer

export const CorrectionSchema = type({
  'correction?': type({
    'correction?': type('boolean').describe(
      'Whether the API was able to suggest a correction (`true`) or not (`false`).',
    ),
    'highlighted?': type('string').describe(
      'The same as `text`, but it highlights the corrected word. Useful when there is more than one word.',
    ),
    'misspelled?': type('boolean').describe(
      'Whether the term was misspelled (`true`) or not (`false`).',
    ),
    'text?': type('string').describe(
      'The corrected term. If the API was not able to correct the term, it will show the original search term.',
    ),
  }).describe(
    'Object that indicates if the term was misspelled and suggests a possible correction.',
  ),
})

export type Correction = typeof CorrectionSchema.infer

export const ErrorSchema = type({
  message: type('string').describe('Error message'),
  stack: type('string').describe('Error stack trace'),
})

export type Error = typeof ErrorSchema.infer

export const FacetsSchema = type({
  'breadcrumb?': type(
    type({
      'href?': type('string').describe('Query link.'),
      'name?': type('string').describe('Human-readable format of the facet key.'),
    }),
  )
    .array()
    .describe('Generated breadcrumb for the given query.'),
  'facets?': type(
    type({
      'hidden?': type('boolean').describe(
        'Whether the client-side should hide the facet (`true`) or not (`false`)',
      ),
      'name?': type('string').describe('Human-readable format of the facet key.'),
      'quantity?': type('number').describe('Number of possible values.'),
      'type?': type("'TEXT' | 'PRICERANGE'").describe(
        'Facet type\n - `TEXT` - The value is a simple text.\n - `PRICERANGE` - The value contains the property `range` representing the minimum and the maximum price for the query.\n',
      ),
      'values?': type(
        type({
          'id?': type('string').describe('Value id'),
          'key?': type('string').describe('Facet key.'),
          'name?': type('string').describe('Human-readable format of the facet value'),
          'quantity?': type('number').describe('Number of resulting products.'),
          'selected?': type('boolean').describe(
            'Whether the value is selected (`true`) or not (`false`).',
          ),
          'value?': type('string').describe('Facet value.'),
        }),
      )
        .array()
        .describe('Possible values.'),
    }),
  )
    .array()
    .describe('List of facets'),
  'queryArgs?': type({
    'query?': type('string').describe('Search term used in the query.'),
    'selectedFacets?': type(
      type({
        'key?': type('string').describe('facet key.'),
        'value?': type('string').describe('facet value.'),
      }),
    )
      .array()
      .describe('Facets used in the query.'),
  }).describe('Term and facets used in the query'),
  'sampling?': type('boolean').describe(
    'Indicates whether there was sampling in the aggregation of facets or not. In search results that have many products, only the first 30000 will be aggregated to avoid performance issues.',
  ),
})

export type Facets = typeof FacetsSchema.infer

export const ProductSearchSchema = type({
  'correction?': type({
    'misspelled?': type('boolean').describe(
      'Whether the term is misspelled (`true`) or not (`false`).',
    ),
  }).describe('Object with information of misspelled terms.'),
  'fuzzy?': type('string').describe(
    'Indicates how the search engine corrected the misspelled word by using fuzzy logic. It can be a number representing the max number of misspelled letters, or the string `auto` suggesting that the search-engine should set this value by itself.',
  ),
  'operator?': type("'and' | 'or'").describe(
    'Indicates how the search-engine dealt with the fullText when there is more than one word.\n * `and` - It means that the products contains all the words in the query.\n * `or` - It means that the results will contain at least one word from the original search query. If `and` was not possible, `or` will be the fallback.',
  ),
  'products?': type(type({})).array().describe('List of products'),
  'recordsFiltered?': type('number').describe('Total number of products.'),
  'translated?': type('boolean').describe(
    'Whether the list of products was translated by the IS (`true`) or not (`false`).',
  ),
})

export type ProductSearch = typeof ProductSearchSchema.infer

export const SearchSuggestionsSchema = type({
  'searches?': type(
    type({
      'count?': type('number').describe('Number of times the term was searched.'),
      'term?': type('string').describe('Search term.'),
    }),
  )
    .array()
    .describe('List of suggested terms.'),
})

export type SearchSuggestions = typeof SearchSuggestionsSchema.infer

export const TopSearchesSchema = type({
  'searches?': type(
    type(
      type({
        'count?': type('number').describe('Number of times the term was searched.'),
        'term?': type('string').describe('Search term.'),
      }),
    ).array(),
  )
    .and(type('unknown[] == 10'))
    .describe('A list of the 10 most searched terms.'),
})

export type TopSearches = typeof TopSearchesSchema.infer

export const FacetsPathParamsSchema = type('string | null')
export const FuzzyParamsSchema = type('string')
export const HideUnavailableItemsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const LocaleParamsSchema = type('string | null')
export const OperatorParamsSchema = type("'and' | 'or'")
export const QueryParamsSchema = type('string')

export const getAutocompleteSuggestionsHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string', 'locale?': 'string | null' })['~standard'] },
  response: { '~standard': AutocompleteSearchSuggestionsSchema['~standard'] },
})

export const getBannersFacetsHandler = defineHandler({
  param: { '~standard': type({ facets: 'string | null' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string', 'locale?': 'string | null' })['~standard'] },
  response: { '~standard': BannersSchema['~standard'] },
})

export const getCorrectionSearchHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string', 'locale?': 'string | null' })['~standard'] },
  response: { '~standard': CorrectionSchema['~standard'] },
})

export const getFacetsFacetsHandler = defineHandler({
  param: { '~standard': type({ facets: 'string | null' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'locale?': 'string | null',
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FacetsSchema['~standard'] },
})

export const getProductSearchFacetsHandler = defineHandler({
  param: { '~standard': type({ facets: 'string | null' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'simulationBehavior?': "'default' | 'skip' | 'only1P' | null",
      'count?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?':
        "'price:desc' | 'price:asc' | 'orders:desc' | 'name:desc' | 'name:asc' | 'release:desc' | 'discount:desc' | null",
      'locale?': 'string | null',
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ProductSearchSchema['~standard'] },
})

export const getSearchSuggestionsHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string', 'locale?': 'string | null' })['~standard'] },
  response: { '~standard': SearchSuggestionsSchema['~standard'] },
})

export const getTopSearchesHandler = defineHandler({
  query: { '~standard': type({ 'locale?': 'string | null' })['~standard'] },
  response: { '~standard': TopSearchesSchema['~standard'] },
})
