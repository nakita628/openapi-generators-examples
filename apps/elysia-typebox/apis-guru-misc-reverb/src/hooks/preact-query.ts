import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getArticlesKey() {
  return ['articles'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getComparisonShoppingPagesKey() {
  return ['comparison_shopping_pages'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getCountriesKey() {
  return ['countries'] as const
}

export function getCspsKey() {
  return ['csps'] as const
}

export function getCuratedSetsKey() {
  return ['curated_sets'] as const
}

export function getCurrenciesKey() {
  return ['currencies'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getHandpickedKey() {
  return ['handpicked'] as const
}

export function getListingConditionsKey() {
  return ['listing_conditions'] as const
}

export function getListingsKey() {
  return ['listings'] as const
}

export function getMyKey() {
  return ['my'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getPaymentMethodsKey() {
  return ['payment_methods'] as const
}

export function getPriceguideKey() {
  return ['priceguide'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSalesKey() {
  return ['sales'] as const
}

export function getShippingKey() {
  return ['shipping'] as const
}

export function getShopKey() {
  return ['shop'] as const
}

export function getShopsKey() {
  return ['shops'] as const
}

export function getWantsKey() {
  return ['wants'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getArticlesQueryKey(options?: Parameters<typeof client.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles', keyArgs] as const
}

export function getArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesQueryKey>
  >({
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArticlesCategoriesQueryKey() {
  return ['articles', '/articles/categories'] as const
}

export function getArticlesCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.articles.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.articles.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.articles.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesCategoriesQueryKey>
  >({
    queryKey: getArticlesCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.articles.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.articles.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.articles.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.articles.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.articles.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesFlatQueryKey() {
  return ['categories', '/categories/flat'] as const
}

export function getCategoriesFlatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.flat.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.flat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesFlatQueryKey>
  >({
    queryKey: getCategoriesFlatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.flat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesFlat<
  TData = Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.flat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesFlatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.flat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesFlatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesFlat<
  TData = Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.flat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesFlatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.flat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesFlatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesTaxonomyQueryKey() {
  return ['categories', '/categories/taxonomy'] as const
}

export function getCategoriesTaxonomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.taxonomy.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.taxonomy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.taxonomy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesTaxonomyQueryKey>
  >({
    queryKey: getCategoriesTaxonomyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.taxonomy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesTaxonomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.taxonomy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTaxonomyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.taxonomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesTaxonomyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesTaxonomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.taxonomy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesTaxonomyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.taxonomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesTaxonomyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesProductTypeCategoryQueryKey(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
) {
  return ['categories', '/categories/{product_type}/{category}', params, params2] as const
}

export function getCategoriesProductTypeCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesProductTypeCategoryQueryKey>
  >({
    queryKey: getCategoriesProductTypeCategoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesProductTypeCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesProductTypeCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCategoriesProductTypeCategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCategoriesProductTypeCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.categories>[0],
  params2: Parameters<ReturnType<typeof client.categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesProductTypeCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCategoriesProductTypeCategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCategoriesUuidQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{uuid}', params] as const
}

export function getCategoriesUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesUuidQueryKey>
  >({
    queryKey: getCategoriesUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getComparisonShoppingPagesQueryKey() {
  return ['comparison_shopping_pages', '/comparison_shopping_pages'] as const
}

export function getComparisonShoppingPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>['error'], null>,
>(options?: Parameters<typeof client.comparison_shopping_pages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComparisonShoppingPagesQueryKey>
  >({
    queryKey: getComparisonShoppingPagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comparison_shopping_pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComparisonShoppingPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comparison_shopping_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getComparisonShoppingPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComparisonShoppingPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comparison_shopping_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getComparisonShoppingPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getComparisonShoppingPagesFindQueryKey(
  options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comparison_shopping_pages', '/comparison_shopping_pages/find', keyArgs] as const
}

export function getComparisonShoppingPagesFindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComparisonShoppingPagesFindQueryKey>
  >({
    queryKey: getComparisonShoppingPagesFindQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comparison_shopping_pages.find.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComparisonShoppingPagesFind<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesFindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getComparisonShoppingPagesFindQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComparisonShoppingPagesFind<
  TData = Extract<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesFindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getComparisonShoppingPagesFindQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdQueryKey(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
) {
  return ['comparison_shopping_pages', '/comparison_shopping_pages/{id}', params] as const
}

export function getComparisonShoppingPagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComparisonShoppingPagesIdQueryKey>
  >({
    queryKey: getComparisonShoppingPagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comparison_shopping_pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useComparisonShoppingPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getComparisonShoppingPagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComparisonShoppingPagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getComparisonShoppingPagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdListingsQueryKey(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'comparison_shopping_pages',
    '/comparison_shopping_pages/{id}/listings',
    params,
    keyArgs,
  ] as const
}

export function getComparisonShoppingPagesIdListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComparisonShoppingPagesIdListingsQueryKey>
  >({
    queryKey: getComparisonShoppingPagesIdListingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comparison_shopping_pages(params)
        .listings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useComparisonShoppingPagesIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getComparisonShoppingPagesIdListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComparisonShoppingPagesIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getComparisonShoppingPagesIdListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdReviewsQueryKey(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
) {
  return ['comparison_shopping_pages', '/comparison_shopping_pages/{id}/reviews', params] as const
}

export function getComparisonShoppingPagesIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComparisonShoppingPagesIdReviewsQueryKey>
  >({
    queryKey: getComparisonShoppingPagesIdReviewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comparison_shopping_pages(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useComparisonShoppingPagesIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getComparisonShoppingPagesIdReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComparisonShoppingPagesIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.comparison_shopping_pages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComparisonShoppingPagesIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getComparisonShoppingPagesIdReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsConversationIdOfferMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/offer', 'POST'] as const
}

export function getPostConversationsConversationIdOfferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).offer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdOfferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsIdOfferMutationKey() {
  return ['conversations', '/conversations/{id}/offer', 'POST'] as const
}

export function getPostConversationsIdOfferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsIdOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).offer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsIdOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['offer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['offer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsIdOfferMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCountriesQueryKey() {
  return ['countries', '/countries'] as const
}

export function getCountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountriesQueryKey>
  >({
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCspsQueryKey() {
  return ['csps', '/csps'] as const
}

export function getCspsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.get>>['error'], null>,
>(options?: Parameters<typeof client.csps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCspsQueryKey>
  >({
    queryKey: getCspsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.csps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCsps<
  TData = Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCspsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCsps<
  TData = Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCspsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCspsCategoriesQueryKey() {
  return ['csps', '/csps/categories'] as const
}

export function getCspsCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.csps.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCspsCategoriesQueryKey>
  >({
    queryKey: getCspsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.csps.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCspsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCspsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCspsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCspsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCspsFindQueryKey(options?: Parameters<typeof client.csps.find.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['csps', '/csps/find', keyArgs] as const
}

export function getCspsFindQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.find.get>>['error'], null>,
>(options?: Parameters<typeof client.csps.find.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCspsFindQueryKey>
  >({
    queryKey: getCspsFindQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.csps.find.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCspsFind<
  TData = Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.find.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsFindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.find.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCspsFindQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCspsFind<
  TData = Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.find.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCspsFindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.find.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCspsFindQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCspsIdQueryKey(params: Parameters<typeof client.csps>[0]) {
  return ['csps', '/csps/{id}', params] as const
}

export function getCspsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.csps>[0],
  options?: Parameters<ReturnType<typeof client.csps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCspsIdQueryKey>
  >({
    queryKey: getCspsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .csps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCspsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.csps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCspsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.csps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCspsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCspsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.csps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCspsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.csps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCspsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCuratedSetsSlugQueryKey(params: Parameters<typeof client.curated_sets>[0]) {
  return ['curated_sets', '/curated_sets/{slug}', params] as const
}

export function getCuratedSetsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curated_sets>[0],
  options?: Parameters<ReturnType<typeof client.curated_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCuratedSetsSlugQueryKey>
  >({
    queryKey: getCuratedSetsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .curated_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCuratedSetsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curated_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedSetsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curated_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCuratedSetsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCuratedSetsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curated_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedSetsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curated_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCuratedSetsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCurrenciesDisplayQueryKey() {
  return ['currencies', '/currencies/display'] as const
}

export function getCurrenciesDisplayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.display.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.display.get>>['error'], null>,
>(options?: Parameters<typeof client.currencies.display.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.currencies.display.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrenciesDisplayQueryKey>
  >({
    queryKey: getCurrenciesDisplayQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.currencies.display.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCurrenciesDisplay<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.display.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.display.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.currencies.display.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.display.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCurrenciesDisplayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCurrenciesDisplay<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.display.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.display.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.currencies.display.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.display.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCurrenciesDisplayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCurrenciesListingQueryKey() {
  return ['currencies', '/currencies/listing'] as const
}

export function getCurrenciesListingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.listing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.listing.get>>['error'], null>,
>(options?: Parameters<typeof client.currencies.listing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.currencies.listing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrenciesListingQueryKey>
  >({
    queryKey: getCurrenciesListingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.currencies.listing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCurrenciesListing<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.listing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.listing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.currencies.listing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesListingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.listing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCurrenciesListingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCurrenciesListing<
  TData = Extract<
    Awaited<ReturnType<typeof client.currencies.listing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currencies.listing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.currencies.listing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCurrenciesListingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.listing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCurrenciesListingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedbackFeedbackIdQueryKey(params: Parameters<typeof client.feedback>[0]) {
  return ['feedback', '/feedback/{feedback_id}', params] as const
}

export function getFeedbackFeedbackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.feedback>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedbackFeedbackIdQueryKey>
  >({
    queryKey: getFeedbackFeedbackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .feedback(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeedbackFeedbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedbackFeedbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedbackFeedbackIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedbackFeedbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedbackFeedbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedbackFeedbackIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHandpickedSlugQueryKey(
  params: Parameters<typeof client.handpicked>[0],
  options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['handpicked', '/handpicked/{slug}', params, keyArgs] as const
}

export function getHandpickedSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.handpicked>[0],
  options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHandpickedSlugQueryKey>
  >({
    queryKey: getHandpickedSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .handpicked(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHandpickedSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.handpicked>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHandpickedSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHandpickedSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHandpickedSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.handpicked>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHandpickedSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHandpickedSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingConditionsQueryKey() {
  return ['listing_conditions', '/listing_conditions'] as const
}

export function getListingConditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_conditions.get>>['error'], null>,
>(options?: Parameters<typeof client.listing_conditions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listing_conditions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingConditionsQueryKey>
  >({
    queryKey: getListingConditionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListingConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listing_conditions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listing_conditions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsQueryKey(options?: Parameters<typeof client.listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings', '/listings', keyArgs] as const
}

export function getListingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(options?: Parameters<typeof client.listings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsQueryKey>
  >({
    queryKey: getListingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostListingsMutationKey() {
  return ['listings', '/listings', 'POST'] as const
}

export function getPostListingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listings.post>[0]
      options?: Parameters<typeof client.listings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListings<
  TError = Exclude<Awaited<ReturnType<typeof client.listings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.listings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.listings.post>[0]
          options?: Parameters<typeof client.listings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsAllQueryKey(options?: Parameters<typeof client.listings.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings', '/listings/all', keyArgs] as const
}

export function getListingsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.all.get>>['error'], null>,
>(options?: Parameters<typeof client.listings.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingsAllQueryKey>
  >({
    queryKey: getListingsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listings.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListingsAll<
  TData = Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsAll<
  TData = Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingsFacetsSellerLocationQueryKey() {
  return ['listings', '/listings/facets/seller_location'] as const
}

export function getListingsFacetsSellerLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.listings.facets.seller_location.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsFacetsSellerLocationQueryKey>
  >({
    queryKey: getListingsFacetsSellerLocationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listings.facets.seller_location.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListingsFacetsSellerLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsFacetsSellerLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.facets.seller_location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsFacetsSellerLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsFacetsSellerLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsFacetsSellerLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.facets.seller_location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsFacetsSellerLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getListingsIdNegotiationQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{id}/negotiation', params] as const
}

export function getListingsIdNegotiationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['negotiation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsIdNegotiationQueryKey>
  >({
    queryKey: getListingsIdNegotiationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .negotiation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsIdNegotiation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsIdNegotiationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['negotiation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsIdNegotiationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsIdNegotiation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsIdNegotiationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['negotiation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsIdNegotiationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostListingsIdOfferMutationKey() {
  return ['listings', '/listings/{id}/offer', 'POST'] as const
}

export function getPostListingsIdOfferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['offer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.listings>['offer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['offer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsIdOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).offer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListingsIdOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['offer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['offer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.listings>['offer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['offer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsIdOfferMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsListingIdBumpQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{listing_id}/bump', params] as const
}

export function getListingsListingIdBumpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['bump']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsListingIdBumpQueryKey>
  >({
    queryKey: getListingsListingIdBumpQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .bump.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsListingIdBump<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdBumpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['bump']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsListingIdBumpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsListingIdBump<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdBumpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['bump']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsListingIdBumpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostListingsListingIdBumpBudgetTypeMutationKey() {
  return ['listings', '/listings/{listing_id}/bump/{budget_type}', 'POST'] as const
}

export function getPostListingsListingIdBumpBudgetTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  params2: Parameters<ReturnType<typeof client.listings>['bump']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsListingIdBumpBudgetTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).bump(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListingsListingIdBumpBudgetType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  params2: Parameters<ReturnType<typeof client.listings>['bump']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.listings>['bump']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsListingIdBumpBudgetTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListingsListingIdConversationsMutationKey() {
  return ['listings', '/listings/{listing_id}/conversations', 'POST'] as const
}

export function getPostListingsListingIdConversationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.listings>['conversations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['conversations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsListingIdConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListingsListingIdConversations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['conversations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.listings>['conversations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['conversations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsListingIdConversationsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsListingIdImagesQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{listing_id}/images', params] as const
}

export function getListingsListingIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsListingIdImagesQueryKey>
  >({
    queryKey: getListingsListingIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsListingIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsListingIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsListingIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsListingIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteListingsListingIdImagesImageIdMutationKey() {
  return ['listings', '/listings/{listing_id}/images/{image_id}', 'DELETE'] as const
}

export function getDeleteListingsListingIdImagesImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  params2: Parameters<ReturnType<typeof client.listings>['images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListingsListingIdImagesImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).images(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListingsListingIdImagesImageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  params2: Parameters<ReturnType<typeof client.listings>['images']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.listings>['images']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.listings>['images']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteListingsListingIdImagesImageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsListingIdSalesQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{listing_id}/sales', params] as const
}

export function getListingsListingIdSalesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['sales']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsListingIdSalesQueryKey>
  >({
    queryKey: getListingsListingIdSalesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .sales.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsListingIdSales<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdSalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['sales']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsListingIdSalesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsListingIdSales<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsListingIdSalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['sales']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsListingIdSalesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getListingsSlugQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{slug}', params] as const
}

export function getListingsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsSlugQueryKey>
  >({
    queryKey: getListingsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutListingsSlugMutationKey() {
  return ['listings', '/listings/{slug}', 'PUT'] as const
}

export function getPutListingsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.listings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListingsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListingsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.listings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListingsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteListingsSlugMutationKey() {
  return ['listings', '/listings/{slug}', 'DELETE'] as const
}

export function getDeleteListingsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.listings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListingsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListingsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.listings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteListingsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsSlugEditQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{slug}/edit', params] as const
}

export function getListingsSlugEditQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['edit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsSlugEditQueryKey>
  >({
    queryKey: getListingsSlugEditQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .edit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsSlugEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugEditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingsSlugEditQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingsSlugEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugEditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingsSlugEditQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostListingsSlugFlagMutationKey() {
  return ['listings', '/listings/{slug}/flag', 'POST'] as const
}

export function getPostListingsSlugFlagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['flag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['flag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.listings>['flag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['flag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsSlugFlagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).flag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListingsSlugFlag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['flag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['flag']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.listings>['flag']['post']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['flag']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsSlugFlagMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsSlugReviewsQueryKey(params: Parameters<typeof client.listings>[0]) {
  return ['listings', '/listings/{slug}/reviews', params] as const
}

export function getListingsSlugReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsSlugReviewsQueryKey>
  >({
    queryKey: getListingsSlugReviewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsSlugReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsSlugReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsSlugReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsSlugReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostListingsSlugReviewsMutationKey() {
  return ['listings', '/listings/{slug}/reviews', 'POST'] as const
}

export function getPostListingsSlugReviewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.listings>['reviews']['post']>[0]
      options?: Parameters<ReturnType<typeof client.listings>['reviews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListingsSlugReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listings(params).reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListingsSlugReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.listings>['reviews']['post']>[0]
          options?: Parameters<ReturnType<typeof client.listings>['reviews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListingsSlugReviewsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListingsSlugSimilarListingsQueryKey(
  params: Parameters<typeof client.listings>[0],
) {
  return ['listings', '/listings/{slug}/similar_listings', params] as const
}

export function getListingsSlugSimilarListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: Parameters<ReturnType<typeof client.listings>['similar_listings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingsSlugSimilarListingsQueryKey>
  >({
    queryKey: getListingsSlugSimilarListingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .listings(params)
        .similar_listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListingsSlugSimilarListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugSimilarListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['similar_listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListingsSlugSimilarListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListingsSlugSimilarListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingsSlugSimilarListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['similar_listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListingsSlugSimilarListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyAccountQueryKey() {
  return ['my', '/my/account'] as const
}

export function getMyAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.get>>['error'], null>,
>(options?: Parameters<typeof client.my.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyAccountQueryKey>
  >({
    queryKey: getMyAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyAccount<
  TData = Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyAccount<
  TData = Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMyAccountMutationKey() {
  return ['my', '/my/account', 'PUT'] as const
}

export function getPutMyAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.my.account.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.my.account.put>[0]
      options?: Parameters<typeof client.my.account.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.my.account.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.my.account.put>[0]
          options?: Parameters<typeof client.my.account.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyAddressesQueryKey() {
  return ['my', '/my/addresses'] as const
}

export function getMyAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.my.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyAddressesQueryKey>
  >({
    queryKey: getMyAddressesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyAddressesMutationKey() {
  return ['my', '/my/addresses', 'POST'] as const
}

export function getPostMyAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.my.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.my.addresses.post>[0]
      options?: Parameters<typeof client.my.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.my.addresses.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.my.addresses.post>[0]
          options?: Parameters<typeof client.my.addresses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMyAddressesAddressIdMutationKey() {
  return ['my', '/my/addresses/{address_id}', 'PUT'] as const
}

export function getPutMyAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.addresses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.addresses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.addresses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.my.addresses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.addresses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.addresses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.addresses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.addresses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.my.addresses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyAddressesAddressIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyAddressesAddressIdMutationKey() {
  return ['my', '/my/addresses/{address_id}', 'DELETE'] as const
}

export function getDeleteMyAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.addresses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.addresses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.addresses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.addresses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyAddressesAddressIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyConversationsQueryKey(
  options?: Parameters<typeof client.my.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/conversations', keyArgs] as const
}

export function getMyConversationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.my.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyConversationsQueryKey>
  >({
    queryKey: getMyConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyConversations<
  TData = Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyConversations<
  TData = Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyConversationsMutationKey() {
  return ['my', '/my/conversations', 'POST'] as const
}

export function getPostMyConversationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.my.conversations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.my.conversations.post>[0]
      options?: Parameters<typeof client.my.conversations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.my.conversations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.my.conversations.post>[0]
          options?: Parameters<typeof client.my.conversations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyConversationsConversationIdMessagesMutationKey() {
  return ['my', '/my/conversations/{conversation_id}/messages', 'POST'] as const
}

export function getPostMyConversationsConversationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.conversations>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.conversations>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.conversations>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyConversationsConversationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.conversations(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.conversations>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.conversations>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.conversations>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyConversationsConversationIdMessagesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyConversationsIdQueryKey(
  params: Parameters<typeof client.my.conversations>[0],
) {
  return ['my', '/my/conversations/{id}', params] as const
}

export function getMyConversationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.conversations>[0],
  options?: Parameters<ReturnType<typeof client.my.conversations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyConversationsIdQueryKey>
  >({
    queryKey: getMyConversationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyConversationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyConversationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyConversationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyConversationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyConversationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyConversationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMyConversationsIdMutationKey() {
  return ['my', '/my/conversations/{id}', 'PUT'] as const
}

export function getPutMyConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.conversations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.conversations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.my.conversations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.conversations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.conversations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.conversations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.conversations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.my.conversations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyConversationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyCountsQueryKey() {
  return ['my', '/my/counts'] as const
}

export function getMyCountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.counts.get>>['error'], null>,
>(options?: Parameters<typeof client.my.counts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyCountsQueryKey>
  >({
    queryKey: getMyCountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyCounts<
  TData = Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.counts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyCountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyCounts<
  TData = Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.counts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyCountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyCuratedSetProductProductIdMutationKey() {
  return ['my', '/my/curated_set/product/{product_id}', 'POST'] as const
}

export function getPostMyCuratedSetProductProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.curated_set.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.curated_set.product>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.curated_set.product>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyCuratedSetProductProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.curated_set.product(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyCuratedSetProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.curated_set.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.curated_set.product>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.curated_set.product>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyCuratedSetProductProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyCuratedSetProductProductIdMutationKey() {
  return ['my', '/my/curated_set/product/{product_id}', 'DELETE'] as const
}

export function getDeleteMyCuratedSetProductProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.curated_set.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.curated_set.product>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.curated_set.product>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyCuratedSetProductProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.curated_set.product(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyCuratedSetProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.curated_set.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.curated_set.product>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.curated_set.product>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.curated_set.product>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyCuratedSetProductProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFeedQueryKey() {
  return ['my', '/my/feed'] as const
}

export function getMyFeedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.get>>['error'], null>,
>(options?: Parameters<typeof client.my.feed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFeedQueryKey>
  >({
    queryKey: getMyFeedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFeed<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFeed<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFeedCustomizeQueryKey() {
  return ['my', '/my/feed/customize'] as const
}

export function getMyFeedCustomizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feed.customize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.customize.get>>['error'], null>,
>(options?: Parameters<typeof client.my.feed.customize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.feed.customize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFeedCustomizeQueryKey>
  >({
    queryKey: getMyFeedCustomizeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.feed.customize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFeedCustomize<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feed.customize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.customize.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.customize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedCustomizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.customize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFeedCustomizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFeedCustomize<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feed.customize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.customize.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.customize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedCustomizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.customize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFeedCustomizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFeedGridQueryKey() {
  return ['my', '/my/feed/grid'] as const
}

export function getMyFeedGridQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.grid.get>>['error'], null>,
>(options?: Parameters<typeof client.my.feed.grid.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFeedGridQueryKey>
  >({
    queryKey: getMyFeedGridQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.feed.grid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFeedGrid<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.grid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedGridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.grid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFeedGridQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFeedGrid<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.grid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedGridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.grid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFeedGridQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFeedbackReceivedQueryKey() {
  return ['my', '/my/feedback/received'] as const
}

export function getMyFeedbackReceivedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feedback.received.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.received.get>>['error'], null>,
>(options?: Parameters<typeof client.my.feedback.received.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.feedback.received.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFeedbackReceivedQueryKey>
  >({
    queryKey: getMyFeedbackReceivedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.feedback.received.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFeedbackReceived<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feedback.received.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.received.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.feedback.received.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedbackReceivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.received.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFeedbackReceivedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFeedbackReceived<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.feedback.received.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.received.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.feedback.received.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedbackReceivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.received.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFeedbackReceivedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFeedbackSentQueryKey() {
  return ['my', '/my/feedback/sent'] as const
}

export function getMyFeedbackSentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.sent.get>>['error'], null>,
>(options?: Parameters<typeof client.my.feedback.sent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFeedbackSentQueryKey>
  >({
    queryKey: getMyFeedbackSentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.feedback.sent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFeedbackSent<
  TData = Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedbackSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFeedbackSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFeedbackSent<
  TData = Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFeedbackSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFeedbackSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFollowsQueryKey() {
  return ['my', '/my/follows'] as const
}

export function getMyFollowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.get>>['error'], null>,
>(options?: Parameters<typeof client.my.follows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsQueryKey>
  >({
    queryKey: getMyFollowsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollows<
  TData = Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFollowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFollows<
  TData = Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFollowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyFollowsArticlesQueryKey() {
  return ['my', '/my/follows/articles'] as const
}

export function getMyFollowsArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.my.follows.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.follows.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsArticlesQueryKey>
  >({
    queryKey: getMyFollowsArticlesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.follows.articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFollowsArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFollowsArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.follows.articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFollowsArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyFollowsArticlesMutationKey() {
  return ['my', '/my/follows/articles', 'POST'] as const
}

export function getPostMyFollowsArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.my.follows.articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.my.follows.articles.post>[0]
      options?: Parameters<typeof client.my.follows.articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.follows.articles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.my.follows.articles.post>[0]
          options?: Parameters<typeof client.my.follows.articles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsArticlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsBrandsSlugQueryKey(
  params: Parameters<typeof client.my.follows.brands>[0],
) {
  return ['my', '/my/follows/brands/{slug}', params] as const
}

export function getMyFollowsBrandsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.brands>[0],
  options?: Parameters<ReturnType<typeof client.my.follows.brands>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsBrandsSlugQueryKey>
  >({
    queryKey: getMyFollowsBrandsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .brands(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsBrandsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.brands>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsBrandsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.brands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyFollowsBrandsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyFollowsBrandsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.brands>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsBrandsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.brands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyFollowsBrandsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMyFollowsBrandsSlugMutationKey() {
  return ['my', '/my/follows/brands/{slug}', 'POST'] as const
}

export function getPostMyFollowsBrandsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.brands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.brands>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.brands>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsBrandsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.brands(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsBrandsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.brands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.brands>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.brands>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsBrandsSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsBrandsSlugMutationKey() {
  return ['my', '/my/follows/brands/{slug}', 'DELETE'] as const
}

export function getDeleteMyFollowsBrandsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.brands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.brands>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.brands>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsBrandsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.brands(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsBrandsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.brands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.brands>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.brands>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsBrandsSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsCategoriesCategorySubcategoryQueryKey(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
) {
  return ['my', '/my/follows/categories/{category}/{subcategory}', params, params2] as const
}

export function getMyFollowsCategoriesCategorySubcategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsCategoriesCategorySubcategoryQueryKey>
  >({
    queryKey: getMyFollowsCategoriesCategorySubcategoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .categories(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsCategoriesCategorySubcategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCategoriesCategorySubcategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyFollowsCategoriesCategorySubcategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyFollowsCategoriesCategorySubcategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCategoriesCategorySubcategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyFollowsCategoriesCategorySubcategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMyFollowsCategoriesCategorySubcategoryMutationKey() {
  return ['my', '/my/follows/categories/{category}/{subcategory}', 'POST'] as const
}

export function getPostMyFollowsCategoriesCategorySubcategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsCategoriesCategorySubcategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows
        .categories(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsCategoriesCategorySubcategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.my.follows.categories>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsCategoriesCategorySubcategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsCategoriesCategorySubcategoryMutationKey() {
  return ['my', '/my/follows/categories/{category}/{subcategory}', 'DELETE'] as const
}

export function getDeleteMyFollowsCategoriesCategorySubcategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsCategoriesCategorySubcategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows
        .categories(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsCategoriesCategorySubcategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  params2: Parameters<ReturnType<typeof client.my.follows.categories>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.my.follows.categories>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsCategoriesCategorySubcategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsCategoriesIdentifierQueryKey(
  params: Parameters<typeof client.my.follows.categories>[0],
) {
  return ['my', '/my/follows/categories/{identifier}', params] as const
}

export function getMyFollowsCategoriesIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: Parameters<ReturnType<typeof client.my.follows.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsCategoriesIdentifierQueryKey>
  >({
    queryKey: getMyFollowsCategoriesIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsCategoriesIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCategoriesIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyFollowsCategoriesIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyFollowsCategoriesIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCategoriesIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyFollowsCategoriesIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMyFollowsCategoriesIdentifierMutationKey() {
  return ['my', '/my/follows/categories/{identifier}', 'POST'] as const
}

export function getPostMyFollowsCategoriesIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsCategoriesIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsCategoriesIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsCategoriesIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsCategoriesIdentifierMutationKey() {
  return ['my', '/my/follows/categories/{identifier}', 'DELETE'] as const
}

export function getDeleteMyFollowsCategoriesIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsCategoriesIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsCategoriesIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsCategoriesIdentifierMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyFollowsCategoriesUuidMutationKey() {
  return ['my', '/my/follows/categories/{uuid}', 'POST'] as const
}

export function getPostMyFollowsCategoriesUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsCategoriesUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsCategoriesUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsCategoriesUuidMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsCollectionsSlugQueryKey(
  params: Parameters<typeof client.my.follows.collections>[0],
) {
  return ['my', '/my/follows/collections/{slug}', params] as const
}

export function getMyFollowsCollectionsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.collections>[0],
  options?: Parameters<ReturnType<typeof client.my.follows.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsCollectionsSlugQueryKey>
  >({
    queryKey: getMyFollowsCollectionsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsCollectionsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCollectionsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyFollowsCollectionsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyFollowsCollectionsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsCollectionsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyFollowsCollectionsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMyFollowsCollectionsSlugMutationKey() {
  return ['my', '/my/follows/collections/{slug}', 'POST'] as const
}

export function getPostMyFollowsCollectionsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.collections>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.collections>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsCollectionsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.collections(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsCollectionsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.collections>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.collections>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsCollectionsSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsCollectionsSlugMutationKey() {
  return ['my', '/my/follows/collections/{slug}', 'DELETE'] as const
}

export function getDeleteMyFollowsCollectionsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsCollectionsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsCollectionsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsCollectionsSlugMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsHandpickedSlugQueryKey(
  params: Parameters<typeof client.my.follows.handpicked>[0],
) {
  return ['my', '/my/follows/handpicked/{slug}', params] as const
}

export function getMyFollowsHandpickedSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.handpicked>[0],
  options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsHandpickedSlugQueryKey>
  >({
    queryKey: getMyFollowsHandpickedSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .handpicked(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsHandpickedSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.handpicked>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsHandpickedSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyFollowsHandpickedSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyFollowsHandpickedSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.handpicked>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsHandpickedSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyFollowsHandpickedSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMyFollowsHandpickedSlugMutationKey() {
  return ['my', '/my/follows/handpicked/{slug}', 'POST'] as const
}

export function getPostMyFollowsHandpickedSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.handpicked>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.handpicked>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsHandpickedSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.handpicked(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsHandpickedSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.handpicked>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.handpicked>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsHandpickedSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsHandpickedSlugMutationKey() {
  return ['my', '/my/follows/handpicked/{slug}', 'DELETE'] as const
}

export function getDeleteMyFollowsHandpickedSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.handpicked>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.handpicked>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsHandpickedSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.handpicked(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsHandpickedSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.handpicked>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.handpicked>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsHandpickedSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsSearchQueryKey() {
  return ['my', '/my/follows/search'] as const
}

export function getMyFollowsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.search.get>>['error'], null>,
>(options?: Parameters<typeof client.my.follows.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.follows.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsSearchQueryKey>
  >({
    queryKey: getMyFollowsSearchQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.follows.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFollowsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFollowsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.follows.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.follows.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFollowsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyFollowsSearchMutationKey() {
  return ['my', '/my/follows/search', 'POST'] as const
}

export function getPostMyFollowsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.my.follows.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.my.follows.search.post>[0]
      options?: Parameters<typeof client.my.follows.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.my.follows.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.my.follows.search.post>[0]
          options?: Parameters<typeof client.my.follows.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyFollowsShopsSlugQueryKey(
  params: Parameters<typeof client.my.follows.shops>[0],
) {
  return ['my', '/my/follows/shops/{slug}', params] as const
}

export function getMyFollowsShopsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.shops>[0],
  options?: Parameters<ReturnType<typeof client.my.follows.shops>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyFollowsShopsSlugQueryKey>
  >({
    queryKey: getMyFollowsShopsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.follows
        .shops(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyFollowsShopsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsShopsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyFollowsShopsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyFollowsShopsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.follows.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyFollowsShopsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyFollowsShopsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyFollowsShopsSlugMutationKey() {
  return ['my', '/my/follows/shops/{slug}', 'POST'] as const
}

export function getPostMyFollowsShopsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.shops>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.shops>['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.shops>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsShopsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.shops(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsShopsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.shops>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.shops>['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.shops>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsShopsSlugMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsShopsSlugMutationKey() {
  return ['my', '/my/follows/shops/{slug}', 'DELETE'] as const
}

export function getDeleteMyFollowsShopsSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows.shops>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows.shops>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows.shops>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsShopsSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows.shops(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsShopsSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows.shops>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows.shops>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows.shops>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsShopsSlugMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsFollowIdMutationKey() {
  return ['my', '/my/follows/{follow_id}', 'DELETE'] as const
}

export function getDeleteMyFollowsFollowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsFollowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsFollowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsFollowIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyFollowsFollowIdAlertMutationKey() {
  return ['my', '/my/follows/{follow_id}/alert', 'POST'] as const
}

export function getPostMyFollowsFollowIdAlertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows>['alert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows>['alert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyFollowsFollowIdAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows(params).alert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyFollowsFollowIdAlert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows>['alert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows>['alert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyFollowsFollowIdAlertMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyFollowsFollowIdAlertMutationKey() {
  return ['my', '/my/follows/{follow_id}/alert', 'DELETE'] as const
}

export function getDeleteMyFollowsFollowIdAlertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.follows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.follows>['alert']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.follows>['alert']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyFollowsFollowIdAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.follows(params).alert.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyFollowsFollowIdAlert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.follows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.follows>['alert']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.follows>['alert']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.follows>['alert']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyFollowsFollowIdAlertMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyListingsQueryKey(options?: Parameters<typeof client.my.listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/listings', keyArgs] as const
}

export function getMyListingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.get>>['error'], null>,
>(options?: Parameters<typeof client.my.listings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyListingsQueryKey>
  >({
    queryKey: getMyListingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyListings<
  TData = Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyListings<
  TData = Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyListingsDraftsQueryKey(
  options?: Parameters<typeof client.my.listings.drafts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/listings/drafts', keyArgs] as const
}

export function getMyListingsDraftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.drafts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.drafts.get>>['error'], null>,
>(options?: Parameters<typeof client.my.listings.drafts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.listings.drafts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyListingsDraftsQueryKey>
  >({
    queryKey: getMyListingsDraftsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.listings.drafts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyListingsDrafts<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.drafts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.drafts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.listings.drafts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.drafts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyListingsDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyListingsDrafts<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.drafts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.drafts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.listings.drafts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.drafts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyListingsDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyListingsNegotiationsQueryKey(
  options?: Parameters<typeof client.my.listings.negotiations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/listings/negotiations', keyArgs] as const
}

export function getMyListingsNegotiationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.negotiations.get>>['error'], null>,
>(options?: Parameters<typeof client.my.listings.negotiations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyListingsNegotiationsQueryKey>
  >({
    queryKey: getMyListingsNegotiationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.listings.negotiations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyListingsNegotiations<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.negotiations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsNegotiationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.negotiations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyListingsNegotiationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyListingsNegotiations<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.negotiations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyListingsNegotiationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.negotiations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyListingsNegotiationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMyListingsSlugStateEndMutationKey() {
  return ['my', '/my/listings/{slug}/state/end', 'PUT'] as const
}

export function getPutMyListingsSlugStateEndMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.listings>['state']['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.listings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.listings>['state']['end']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.listings>['state']['end']['put']>[0]
      options?: Parameters<ReturnType<typeof client.my.listings>['state']['end']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyListingsSlugStateEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.listings(params).state.end.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyListingsSlugStateEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.listings>['state']['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.listings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.listings>['state']['end']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.listings>['state']['end']['put']>[0]
          options?: Parameters<ReturnType<typeof client.my.listings>['state']['end']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyListingsSlugStateEndMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyListsQueryKey() {
  return ['my', '/my/lists'] as const
}

export function getMyListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.my.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyListsQueryKey>
  >({
    queryKey: getMyListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyLists<
  TData = Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyLists<
  TData = Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyNegotiationsBuyingQueryKey(
  options?: Parameters<typeof client.my.negotiations.buying.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/negotiations/buying', keyArgs] as const
}

export function getMyNegotiationsBuyingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.negotiations.buying.get>>['error'], null>,
>(options?: Parameters<typeof client.my.negotiations.buying.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.negotiations.buying.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyNegotiationsBuyingQueryKey>
  >({
    queryKey: getMyNegotiationsBuyingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.negotiations.buying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyNegotiationsBuying<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.negotiations.buying.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyNegotiationsBuyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.negotiations.buying.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyNegotiationsBuyingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyNegotiationsBuying<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.negotiations.buying.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyNegotiationsBuyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.negotiations.buying.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyNegotiationsBuyingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyNegotiationsIdQueryKey(params: Parameters<typeof client.my.negotiations>[0]) {
  return ['my', '/my/negotiations/{id}', params] as const
}

export function getMyNegotiationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: Parameters<ReturnType<typeof client.my.negotiations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyNegotiationsIdQueryKey>
  >({
    queryKey: getMyNegotiationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my
        .negotiations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyNegotiationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyNegotiationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.negotiations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyNegotiationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyNegotiationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyNegotiationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.negotiations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyNegotiationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyNegotiationsIdAcceptMutationKey() {
  return ['my', '/my/negotiations/{id}/accept', 'POST'] as const
}

export function getPostMyNegotiationsIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.negotiations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.negotiations>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.negotiations>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyNegotiationsIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.negotiations(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyNegotiationsIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.negotiations>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.negotiations>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyNegotiationsIdAcceptMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyNegotiationsIdCounterMutationKey() {
  return ['my', '/my/negotiations/{id}/counter', 'POST'] as const
}

export function getPostMyNegotiationsIdCounterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['counter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.negotiations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['counter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.negotiations>['counter']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.negotiations>['counter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyNegotiationsIdCounterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.negotiations(params).counter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyNegotiationsIdCounter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['counter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['counter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.negotiations>['counter']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.negotiations>['counter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyNegotiationsIdCounterMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyNegotiationsIdDeclineMutationKey() {
  return ['my', '/my/negotiations/{id}/decline', 'POST'] as const
}

export function getPostMyNegotiationsIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.negotiations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.negotiations>['decline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.negotiations>['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyNegotiationsIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.negotiations(params).decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyNegotiationsIdDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.negotiations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['decline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.negotiations>['decline']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.negotiations>['decline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyNegotiationsIdDeclineMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyOrdersAwaitingFeedbackQueryKey() {
  return ['my', '/my/orders/awaiting_feedback'] as const
}

export function getMyOrdersAwaitingFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.my.orders.awaiting_feedback.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersAwaitingFeedbackQueryKey>
  >({
    queryKey: getMyOrdersAwaitingFeedbackQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.awaiting_feedback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersAwaitingFeedback<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersAwaitingFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.awaiting_feedback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersAwaitingFeedbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersAwaitingFeedback<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersAwaitingFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.awaiting_feedback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersAwaitingFeedbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyOrdersBuyingAllQueryKey() {
  return ['my', '/my/orders/buying/all'] as const
}

export function getMyOrdersBuyingAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.all.get>>['error'], null>,
>(options?: Parameters<typeof client.my.orders.buying.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.orders.buying.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersBuyingAllQueryKey>
  >({
    queryKey: getMyOrdersBuyingAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.buying.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersBuyingAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersBuyingAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersBuyingAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersBuyingAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyOrdersBuyingByUuidUuidQueryKey(
  params: Parameters<typeof client.my.orders.buying.by_uuid>[0],
) {
  return ['my', '/my/orders/buying/by_uuid/{uuid}', params] as const
}

export function getMyOrdersBuyingByUuidUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying.by_uuid>[0],
  options?: Parameters<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersBuyingByUuidUuidQueryKey>
  >({
    queryKey: getMyOrdersBuyingByUuidUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.buying
        .by_uuid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersBuyingByUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying.by_uuid>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingByUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyOrdersBuyingByUuidUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyOrdersBuyingByUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying.by_uuid>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingByUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyOrdersBuyingByUuidUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyOrdersBuyingUnpaidQueryKey() {
  return ['my', '/my/orders/buying/unpaid'] as const
}

export function getMyOrdersBuyingUnpaidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>['error'], null>,
>(options?: Parameters<typeof client.my.orders.buying.unpaid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersBuyingUnpaidQueryKey>
  >({
    queryKey: getMyOrdersBuyingUnpaidQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.buying.unpaid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersBuyingUnpaid<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingUnpaidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersBuyingUnpaidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersBuyingUnpaid<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingUnpaidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersBuyingUnpaidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyOrdersBuyingIdQueryKey(params: Parameters<typeof client.my.orders.buying>[0]) {
  return ['my', '/my/orders/buying/{id}', params] as const
}

export function getMyOrdersBuyingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying>[0],
  options?: Parameters<ReturnType<typeof client.my.orders.buying>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersBuyingIdQueryKey>
  >({
    queryKey: getMyOrdersBuyingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders
        .buying(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersBuyingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.buying>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersBuyingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersBuyingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.buying>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersBuyingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.buying>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersBuyingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyOrdersBuyingIdMarkReceivedMutationKey() {
  return ['my', '/my/orders/buying/{id}/mark_received', 'POST'] as const
}

export function getPostMyOrdersBuyingIdMarkReceivedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.orders.buying>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyOrdersBuyingIdMarkReceivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.orders
        .buying(params)
        .mark_received.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyOrdersBuyingIdMarkReceived<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.orders.buying>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.my.orders.buying>['mark_received']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyOrdersBuyingIdMarkReceivedMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyOrdersSellingAllQueryKey() {
  return ['my', '/my/orders/selling/all'] as const
}

export function getMyOrdersSellingAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.all.get>>['error'], null>,
>(options?: Parameters<typeof client.my.orders.selling.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.orders.selling.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingAllQueryKey>
  >({
    queryKey: getMyOrdersSellingAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.selling.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersSellingAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersSellingAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyOrdersSellingAwaitingShipmentQueryKey() {
  return ['my', '/my/orders/selling/awaiting_shipment'] as const
}

export function getMyOrdersSellingAwaitingShipmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.my.orders.selling.awaiting_shipment.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingAwaitingShipmentQueryKey>
  >({
    queryKey: getMyOrdersSellingAwaitingShipmentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.selling.awaiting_shipment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingAwaitingShipment<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingAwaitingShipmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.awaiting_shipment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyOrdersSellingAwaitingShipmentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingAwaitingShipment<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingAwaitingShipmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.awaiting_shipment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyOrdersSellingAwaitingShipmentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyOrdersSellingBuyerHistoryBuyerIdQueryKey(
  params: Parameters<typeof client.my.orders.selling.buyer_history>[0],
) {
  return ['my', '/my/orders/selling/buyer_history/{buyer_id}', params] as const
}

export function getMyOrdersSellingBuyerHistoryBuyerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.buyer_history>[0],
  options?: Parameters<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingBuyerHistoryBuyerIdQueryKey>
  >({
    queryKey: getMyOrdersSellingBuyerHistoryBuyerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.selling
        .buyer_history(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingBuyerHistoryBuyerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.buyer_history>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingBuyerHistoryBuyerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyOrdersSellingBuyerHistoryBuyerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingBuyerHistoryBuyerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.buyer_history>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingBuyerHistoryBuyerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyOrdersSellingBuyerHistoryBuyerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyOrdersSellingByUuidUuidQueryKey(
  params: Parameters<typeof client.my.orders.selling.by_uuid>[0],
) {
  return ['my', '/my/orders/selling/by_uuid/{uuid}', params] as const
}

export function getMyOrdersSellingByUuidUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.by_uuid>[0],
  options?: Parameters<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingByUuidUuidQueryKey>
  >({
    queryKey: getMyOrdersSellingByUuidUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.selling
        .by_uuid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingByUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.by_uuid>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingByUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyOrdersSellingByUuidUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingByUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling.by_uuid>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingByUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyOrdersSellingByUuidUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyOrdersSellingUnpaidQueryKey() {
  return ['my', '/my/orders/selling/unpaid'] as const
}

export function getMyOrdersSellingUnpaidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>['error'], null>,
>(options?: Parameters<typeof client.my.orders.selling.unpaid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingUnpaidQueryKey>
  >({
    queryKey: getMyOrdersSellingUnpaidQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders.selling.unpaid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingUnpaid<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingUnpaidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersSellingUnpaidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingUnpaid<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingUnpaidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersSellingUnpaidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyOrdersSellingIdQueryKey(
  params: Parameters<typeof client.my.orders.selling>[0],
) {
  return ['my', '/my/orders/selling/{id}', params] as const
}

export function getMyOrdersSellingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: Parameters<ReturnType<typeof client.my.orders.selling>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyOrdersSellingIdQueryKey>
  >({
    queryKey: getMyOrdersSellingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.orders
        .selling(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyOrdersSellingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyOrdersSellingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyOrdersSellingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyOrdersSellingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyOrdersSellingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMyOrdersSellingIdMarkPickedUpMutationKey() {
  return ['my', '/my/orders/selling/{id}/mark_picked_up', 'POST'] as const
}

export function getPostMyOrdersSellingIdMarkPickedUpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.orders.selling>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyOrdersSellingIdMarkPickedUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.orders
        .selling(params)
        .mark_picked_up.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyOrdersSellingIdMarkPickedUp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyOrdersSellingIdMarkPickedUpMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyOrdersSellingIdShipMutationKey() {
  return ['my', '/my/orders/selling/{id}/ship', 'POST'] as const
}

export function getPostMyOrdersSellingIdShipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['ship']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.orders.selling>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['ship']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.my.orders.selling>['ship']['post']>[0]
      options?: Parameters<ReturnType<typeof client.my.orders.selling>['ship']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyOrdersSellingIdShipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.orders.selling(params).ship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyOrdersSellingIdShip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['ship']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['ship']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.my.orders.selling>['ship']['post']>[0]
          options?: Parameters<ReturnType<typeof client.my.orders.selling>['ship']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyOrdersSellingIdShipMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMyOrdersSellingOrderIdRefundRequestsMutationKey() {
  return ['my', '/my/orders/selling/{order_id}/refund_requests', 'POST'] as const
}

export function getPostMyOrdersSellingOrderIdRefundRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.selling>['refund_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.orders.selling>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['refund_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.orders.selling>['refund_requests']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.my.orders.selling>['refund_requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMyOrdersSellingOrderIdRefundRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.orders
        .selling(params)
        .refund_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMyOrdersSellingOrderIdRefundRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.my.orders.selling>['refund_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.orders.selling>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.my.orders.selling>['refund_requests']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.my.orders.selling>['refund_requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.my.orders.selling>['refund_requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMyOrdersSellingOrderIdRefundRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyPaymentsSellingQueryKey(
  options?: Parameters<typeof client.my.payments.selling.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/payments/selling', keyArgs] as const
}

export function getMyPaymentsSellingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.payments.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payments.selling.get>>['error'], null>,
>(options?: Parameters<typeof client.my.payments.selling.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.payments.selling.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyPaymentsSellingQueryKey>
  >({
    queryKey: getMyPaymentsSellingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.payments.selling.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyPaymentsSelling<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.payments.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payments.selling.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.payments.selling.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPaymentsSellingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payments.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyPaymentsSellingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyPaymentsSelling<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.payments.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payments.selling.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.payments.selling.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPaymentsSellingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payments.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyPaymentsSellingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyPaymentsSellingIdQueryKey(
  params: Parameters<typeof client.my.payments.selling>[0],
) {
  return ['my', '/my/payments/selling/{id}', params] as const
}

export function getMyPaymentsSellingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payments.selling>[0],
  options?: Parameters<ReturnType<typeof client.my.payments.selling>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyPaymentsSellingIdQueryKey>
  >({
    queryKey: getMyPaymentsSellingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.payments
        .selling(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyPaymentsSellingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payments.selling>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPaymentsSellingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.payments.selling>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyPaymentsSellingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyPaymentsSellingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payments.selling>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPaymentsSellingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.payments.selling>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyPaymentsSellingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyPayoutsQueryKey() {
  return ['my', '/my/payouts'] as const
}

export function getMyPayoutsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payouts.get>>['error'], null>,
>(options?: Parameters<typeof client.my.payouts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyPayoutsQueryKey>
  >({
    queryKey: getMyPayoutsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyPayoutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyPayoutsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyPayoutsIdLineItemsQueryKey(params: Parameters<typeof client.my.payouts>[0]) {
  return ['my', '/my/payouts/{id}/line_items', params] as const
}

export function getMyPayoutsIdLineItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payouts>[0],
  options?: Parameters<ReturnType<typeof client.my.payouts>['line_items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyPayoutsIdLineItemsQueryKey>
  >({
    queryKey: getMyPayoutsIdLineItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my
        .payouts(params)
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMyPayoutsIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPayoutsIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.payouts>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMyPayoutsIdLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMyPayoutsIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.my.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyPayoutsIdLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.payouts>['line_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMyPayoutsIdLineItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMyRefundRequestsSellingQueryKey() {
  return ['my', '/my/refund_requests/selling'] as const
}

export function getMyRefundRequestsSellingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.my.refund_requests.selling.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMyRefundRequestsSellingQueryKey>
  >({
    queryKey: getMyRefundRequestsSellingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.refund_requests.selling.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyRefundRequestsSelling<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyRefundRequestsSellingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.refund_requests.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyRefundRequestsSellingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyRefundRequestsSelling<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMyRefundRequestsSellingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.refund_requests.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyRefundRequestsSellingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMyRefundRequestsSellingIdMutationKey() {
  return ['my', '/my/refund_requests/selling/{id}', 'PUT'] as const
}

export function getPutMyRefundRequestsSellingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.refund_requests.selling>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.refund_requests.selling>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.refund_requests.selling>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.refund_requests.selling>['put']>[0]
      options?: Parameters<ReturnType<typeof client.my.refund_requests.selling>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyRefundRequestsSellingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.refund_requests.selling(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyRefundRequestsSellingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.refund_requests.selling>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.refund_requests.selling>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.refund_requests.selling>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.refund_requests.selling>['put']>[0]
          options?: Parameters<ReturnType<typeof client.my.refund_requests.selling>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyRefundRequestsSellingIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMyViewedListingsQueryKey() {
  return ['my', '/my/viewed_listings'] as const
}

export function getMyViewedListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.viewed_listings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.viewed_listings.get>>['error'], null>,
>(options?: Parameters<typeof client.my.viewed_listings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.viewed_listings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyViewedListingsQueryKey>
  >({
    queryKey: getMyViewedListingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.viewed_listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyViewedListings<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.viewed_listings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.viewed_listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.viewed_listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyViewedListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.viewed_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyViewedListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyViewedListings<
  TData = Extract<
    Awaited<ReturnType<typeof client.my.viewed_listings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.viewed_listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.viewed_listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyViewedListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.viewed_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyViewedListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMyWishlistQueryKey() {
  return ['my', '/my/wishlist'] as const
}

export function getMyWishlistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.wishlist.get>>['error'], null>,
>(options?: Parameters<typeof client.my.wishlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMyWishlistQueryKey>
  >({
    queryKey: getMyWishlistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.my.wishlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMyWishlist<
  TData = Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.wishlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyWishlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.wishlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMyWishlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMyWishlist<
  TData = Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.wishlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMyWishlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.wishlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMyWishlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMyWishlistIdMutationKey() {
  return ['my', '/my/wishlist/{id}', 'PUT'] as const
}

export function getPutMyWishlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.wishlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.wishlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.my.wishlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMyWishlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.wishlist(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMyWishlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.wishlist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.wishlist>['put']>[0]
          options?: Parameters<ReturnType<typeof client.my.wishlist>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMyWishlistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMyWishlistIdMutationKey() {
  return ['my', '/my/wishlist/{id}', 'DELETE'] as const
}

export function getDeleteMyWishlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.my.wishlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.my.wishlist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.my.wishlist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMyWishlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.my.wishlist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMyWishlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.my.wishlist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.my.wishlist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.my.wishlist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.my.wishlist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMyWishlistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersOrderIdFeedbackBuyerQueryKey(params: Parameters<typeof client.orders>[0]) {
  return ['orders', '/orders/{order_id}/feedback/buyer', params] as const
}

export function getOrdersOrderIdFeedbackBuyerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersOrderIdFeedbackBuyerQueryKey>
  >({
    queryKey: getOrdersOrderIdFeedbackBuyerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .feedback.buyer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersOrderIdFeedbackBuyer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdFeedbackBuyerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersOrderIdFeedbackBuyerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrdersOrderIdFeedbackBuyer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdFeedbackBuyerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersOrderIdFeedbackBuyerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrdersOrderIdFeedbackBuyerMutationKey() {
  return ['orders', '/orders/{order_id}/feedback/buyer', 'POST'] as const
}

export function getPostOrdersOrderIdFeedbackBuyerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersOrderIdFeedbackBuyerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).feedback.buyer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersOrderIdFeedbackBuyer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersOrderIdFeedbackBuyerMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersOrderIdFeedbackSellerQueryKey(
  params: Parameters<typeof client.orders>[0],
) {
  return ['orders', '/orders/{order_id}/feedback/seller', params] as const
}

export function getOrdersOrderIdFeedbackSellerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersOrderIdFeedbackSellerQueryKey>
  >({
    queryKey: getOrdersOrderIdFeedbackSellerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .feedback.seller.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersOrderIdFeedbackSeller<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdFeedbackSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersOrderIdFeedbackSellerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrdersOrderIdFeedbackSeller<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdFeedbackSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersOrderIdFeedbackSellerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrdersOrderIdFeedbackSellerMutationKey() {
  return ['orders', '/orders/{order_id}/feedback/seller', 'POST'] as const
}

export function getPostOrdersOrderIdFeedbackSellerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersOrderIdFeedbackSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).feedback.seller.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersOrderIdFeedbackSeller<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersOrderIdFeedbackSellerMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentMethodsQueryKey() {
  return ['payment_methods', '/payment_methods'] as const
}

export function getPaymentMethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_methods.get>>['error'], null>,
>(options?: Parameters<typeof client.payment_methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentMethodsQueryKey>
  >({
    queryKey: getPaymentMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentMethods<
  TData = Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentMethods<
  TData = Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPriceguideIdTransactionsSummaryQueryKey(
  params: Parameters<typeof client.priceguide>[0],
  options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['priceguide', '/priceguide/{id}/transactions/summary', params, keyArgs] as const
}

export function getPriceguideIdTransactionsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.priceguide>[0],
  options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPriceguideIdTransactionsSummaryQueryKey>
  >({
    queryKey: getPriceguideIdTransactionsSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .priceguide(params)
        .transactions.summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePriceguideIdTransactionsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.priceguide>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPriceguideIdTransactionsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPriceguideIdTransactionsSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePriceguideIdTransactionsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.priceguide>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPriceguideIdTransactionsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPriceguideIdTransactionsSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProductsReviewsIdQueryKey(
  params: Parameters<typeof client.products.reviews>[0],
) {
  return ['products', '/products/reviews/{id}', params] as const
}

export function getProductsReviewsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.reviews>[0],
  options?: Parameters<ReturnType<typeof client.products.reviews>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsReviewsIdQueryKey>
  >({
    queryKey: getProductsReviewsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .reviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProductsReviewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.reviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsReviewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsReviewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductsReviewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.reviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsReviewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsReviewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProductsReviewsIdMutationKey() {
  return ['products', '/products/reviews/{id}', 'PUT'] as const
}

export function getPutProductsReviewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.products.reviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.reviews>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.products.reviews>['put']>[0]
      options?: Parameters<ReturnType<typeof client.products.reviews>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductsReviewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.reviews(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProductsReviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.reviews>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.products.reviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products.reviews>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.products.reviews>['put']>[0]
          options?: Parameters<ReturnType<typeof client.products.reviews>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProductsReviewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsSlugReviewsQueryKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{slug}/reviews', params] as const
}

export function getProductsSlugReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsSlugReviewsQueryKey>
  >({
    queryKey: getProductsSlugReviewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProductsSlugReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsSlugReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProductsSlugReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProductsSlugReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsSlugReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProductsSlugReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProductsSlugReviewsMutationKey() {
  return ['products', '/products/{slug}/reviews', 'POST'] as const
}

export function getPostProductsSlugReviewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.products>['reviews']['post']>[0]
      options?: Parameters<ReturnType<typeof client.products>['reviews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsSlugReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products(params).reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductsSlugReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.products>['reviews']['post']>[0]
          options?: Parameters<ReturnType<typeof client.products>['reviews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductsSlugReviewsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSalesReverbQueryKey() {
  return ['sales', '/sales/reverb'] as const
}

export function getSalesReverbQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.reverb.get>>['error'], null>,
>(options?: Parameters<typeof client.sales.reverb.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesReverbQueryKey>
  >({
    queryKey: getSalesReverbQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales.reverb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSalesReverb<
  TData = Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.reverb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesReverbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.reverb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSalesReverbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalesReverb<
  TData = Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.reverb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesReverbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.reverb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSalesReverbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSalesSellerQueryKey() {
  return ['sales', '/sales/seller'] as const
}

export function getSalesSellerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.seller.get>>['error'], null>,
>(options?: Parameters<typeof client.sales.seller.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesSellerQueryKey>
  >({
    queryKey: getSalesSellerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales.seller.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSalesSeller<
  TData = Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.seller.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.seller.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSalesSellerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalesSeller<
  TData = Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.seller.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSalesSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.seller.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSalesSellerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSalesSaleIdListingsMutationKey() {
  return ['sales', '/sales/{sale_id}/listings', 'POST'] as const
}

export function getPostSalesSaleIdListingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sales>['listings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sales>['listings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSalesSaleIdListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales(params).listings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSalesSaleIdListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sales>['listings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sales>['listings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSalesSaleIdListingsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSalesSaleIdListingsMutationKey() {
  return ['sales', '/sales/{sale_id}/listings', 'DELETE'] as const
}

export function getDeleteSalesSaleIdListingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sales>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sales>['listings']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sales>['listings']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSalesSaleIdListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sales(params).listings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSalesSaleIdListings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sales>['listings']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sales>['listings']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sales>['listings']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSalesSaleIdListingsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSalesSlugQueryKey(params: Parameters<typeof client.sales>[0]) {
  return ['sales', '/sales/{slug}', params] as const
}

export function getSalesSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options?: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesSlugQueryKey>
  >({
    queryKey: getSalesSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sales(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSalesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSalesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSalesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSalesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSalesSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSalesSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShippingProvidersQueryKey() {
  return ['shipping', '/shipping/providers'] as const
}

export function getShippingProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipping.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.shipping.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shipping.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShippingProvidersQueryKey>
  >({
    queryKey: getShippingProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shipping.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShippingProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipping.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shipping.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShippingProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShippingProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShippingProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipping.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shipping.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShippingProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShippingProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShippingRegionsQueryKey() {
  return ['shipping', '/shipping/regions'] as const
}

export function getShippingRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.shipping.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShippingRegionsQueryKey>
  >({
    queryKey: getShippingRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shipping.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShippingRegions<
  TData = Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShippingRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShippingRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShippingRegions<
  TData = Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShippingRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShippingRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopQueryKey() {
  return ['shop', '/shop'] as const
}

export function getShopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.get>>['error'], null>,
>(options?: Parameters<typeof client.shop.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShopQueryKey>
  >({
    queryKey: getShopQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShop<
  TData = Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShop<
  TData = Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutShopMutationKey() {
  return ['shop', '/shop', 'PUT'] as const
}

export function getPutShopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shop.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shop.put>[0]
      options?: Parameters<typeof client.shop.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShop<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shop.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shop.put>[0]
          options?: Parameters<typeof client.shop.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutShopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShopListingConditionsQueryKey() {
  return ['shop', '/shop/listing_conditions'] as const
}

export function getShopListingConditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.listing_conditions.get>>['error'], null>,
>(options?: Parameters<typeof client.shop.listing_conditions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopListingConditionsQueryKey>
  >({
    queryKey: getShopListingConditionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shop.listing_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShopListingConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.listing_conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopListingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopListingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopListingConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.listing_conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopListingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopListingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopPaymentMethodsQueryKey() {
  return ['shop', '/shop/payment_methods'] as const
}

export function getShopPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.payment_methods.get>>['error'], null>,
>(options?: Parameters<typeof client.shop.payment_methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shop.payment_methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShopPaymentMethodsQueryKey>
  >({
    queryKey: getShopPaymentMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shop.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShopPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopVacationQueryKey() {
  return ['shop', '/shop/vacation'] as const
}

export function getShopVacationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.get>>['error'], null>,
>(options?: Parameters<typeof client.shop.vacation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShopVacationQueryKey>
  >({
    queryKey: getShopVacationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shop.vacation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShopVacation<
  TData = Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShopVacationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.vacation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopVacationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopVacation<
  TData = Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShopVacationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.vacation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopVacationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostShopVacationMutationKey() {
  return ['shop', '/shop/vacation', 'POST'] as const
}

export function getPostShopVacationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shop.vacation.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.shop.vacation.post>[0]
      options?: Parameters<typeof client.shop.vacation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShopVacationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shop.vacation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShopVacation<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shop.vacation.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.shop.vacation.post>[0]
          options?: Parameters<typeof client.shop.vacation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShopVacationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShopVacationMutationKey() {
  return ['shop', '/shop/vacation', 'DELETE'] as const
}

export function getDeleteShopVacationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shop.vacation.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.shop.vacation.delete>[0]
      options?: Parameters<typeof client.shop.vacation.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShopVacationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shop.vacation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShopVacation<
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shop.vacation.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.shop.vacation.delete>[0]
          options?: Parameters<typeof client.shop.vacation.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShopVacationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShopsIdStorefrontsQueryKey(params: Parameters<typeof client.shops>[0]) {
  return ['shops', '/shops/{id}/storefronts', params] as const
}

export function getShopsIdStorefrontsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['storefronts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopsIdStorefrontsQueryKey>
  >({
    queryKey: getShopsIdStorefrontsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .storefronts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsIdStorefronts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsIdStorefrontsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['storefronts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopsIdStorefrontsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopsIdStorefronts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsIdStorefrontsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['storefronts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopsIdStorefrontsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopsShopIdShippingProfilesQueryKey(params: Parameters<typeof client.shops>[0]) {
  return ['shops', '/shops/{shop_id}/shipping_profiles', params] as const
}

export function getShopsShopIdShippingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['shipping_profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopsShopIdShippingProfilesQueryKey>
  >({
    queryKey: getShopsShopIdShippingProfilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .shipping_profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsShopIdShippingProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsShopIdShippingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['shipping_profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShopsShopIdShippingProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShopsShopIdShippingProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsShopIdShippingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['shipping_profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShopsShopIdShippingProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShopsSlugQueryKey(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shops', '/shops/{slug}', params, keyArgs] as const
}

export function getShopsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShopsSlugQueryKey>
  >({
    queryKey: getShopsSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopsSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopsSlugFeedbackQueryKey(params: Parameters<typeof client.shops>[0]) {
  return ['shops', '/shops/{slug}/feedback', params] as const
}

export function getShopsSlugFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopsSlugFeedbackQueryKey>
  >({
    queryKey: getShopsSlugFeedbackQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsSlugFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShopsSlugFeedbackQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShopsSlugFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShopsSlugFeedbackQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShopsSlugFeedbackBuyerQueryKey(params: Parameters<typeof client.shops>[0]) {
  return ['shops', '/shops/{slug}/feedback/buyer', params] as const
}

export function getShopsSlugFeedbackBuyerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['buyer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopsSlugFeedbackBuyerQueryKey>
  >({
    queryKey: getShopsSlugFeedbackBuyerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .feedback.buyer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsSlugFeedbackBuyer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackBuyerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['buyer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShopsSlugFeedbackBuyerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShopsSlugFeedbackBuyer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackBuyerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['buyer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShopsSlugFeedbackBuyerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShopsSlugFeedbackSellerQueryKey(params: Parameters<typeof client.shops>[0]) {
  return ['shops', '/shops/{slug}/feedback/seller', params] as const
}

export function getShopsSlugFeedbackSellerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['seller']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShopsSlugFeedbackSellerQueryKey>
  >({
    queryKey: getShopsSlugFeedbackSellerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shops(params)
        .feedback.seller.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShopsSlugFeedbackSeller<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['seller']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShopsSlugFeedbackSellerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShopsSlugFeedbackSeller<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShopsSlugFeedbackSellerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['seller']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShopsSlugFeedbackSellerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWantsQueryKey() {
  return ['wants', '/wants'] as const
}

export function getWantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wants.get>>['error'], null>,
>(options?: Parameters<typeof client.wants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWantsQueryKey>
  >({
    queryKey: getWantsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWants<
  TData = Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWants<
  TData = Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWantsIdMutationKey() {
  return ['wants', '/wants/{id}', 'PUT'] as const
}

export function getPutWantsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wants>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wants>['put']>[0]
      options?: Parameters<ReturnType<typeof client.wants>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wants(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wants>['put']>[0]
          options?: Parameters<ReturnType<typeof client.wants>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWantsIdMutationKey() {
  return ['wants', '/wants/{id}', 'DELETE'] as const
}

export function getDeleteWantsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wants(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wants>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wants>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.wants>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksRegistrationsQueryKey() {
  return ['webhooks', '/webhooks/registrations'] as const
}

export function getWebhooksRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksRegistrationsQueryKey>
  >({
    queryKey: getWebhooksRegistrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.registrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksRegistrationsMutationKey() {
  return ['webhooks', '/webhooks/registrations', 'POST'] as const
}

export function getPostWebhooksRegistrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.registrations.post>[0]
      options?: Parameters<typeof client.webhooks.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksRegistrations<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.registrations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.registrations.post>[0]
          options?: Parameters<typeof client.webhooks.registrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksRegistrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksRegistrationsIdQueryKey(
  params: Parameters<typeof client.webhooks.registrations>[0],
) {
  return ['webhooks', '/webhooks/registrations/{id}', params] as const
}

export function getWebhooksRegistrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.registrations>[0],
  options?: Parameters<ReturnType<typeof client.webhooks.registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksRegistrationsIdQueryKey>
  >({
    queryKey: getWebhooksRegistrationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks
        .registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksRegistrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksRegistrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksRegistrationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksRegistrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks.registrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksRegistrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksRegistrationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWebhooksRegistrationsIdMutationKey() {
  return ['webhooks', '/webhooks/registrations/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksRegistrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.registrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks.registrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksRegistrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.registrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksRegistrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks.registrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks.registrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksRegistrationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
