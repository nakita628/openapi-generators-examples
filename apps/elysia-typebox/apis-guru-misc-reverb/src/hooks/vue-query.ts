import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getArticlesQueryOptions(options?: Parameters<typeof client.articles.get>[0]) {
  return {
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          ReturnType<typeof getArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.articles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesCategoriesQueryKey() {
  return ['articles', '/articles/categories'] as const
}

export function getArticlesCategoriesQueryOptions(
  options?: Parameters<typeof client.articles.categories.get>[0],
) {
  return {
    queryKey: getArticlesCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.articles.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.articles.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.articles.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArticlesCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.articles.categories.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesQueryKey() {
  return ['categories', '/categories'] as const
}

export function getCategoriesQueryOptions(options?: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesFlatQueryKey() {
  return ['categories', '/categories/flat'] as const
}

export function getCategoriesFlatQueryOptions(
  options?: Parameters<typeof client.categories.flat.get>[0],
) {
  return {
    queryKey: getCategoriesFlatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.flat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesFlat<
  TData = Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.flat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.flat.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesFlatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.flat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesFlatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.flat.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesTaxonomyQueryKey() {
  return ['categories', '/categories/taxonomy'] as const
}

export function getCategoriesTaxonomyQueryOptions(
  options?: Parameters<typeof client.categories.taxonomy.get>[0],
) {
  return {
    queryKey: getCategoriesTaxonomyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.taxonomy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.categories.taxonomy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesTaxonomyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.taxonomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesTaxonomyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.taxonomy.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesProductTypeCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.categories>>[0]>,
) {
  return [
    'categories',
    '/categories/{product_type}/{category}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCategoriesProductTypeCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.categories>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.categories>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesProductTypeCategoryQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.categories>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.categories>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesProductTypeCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCategoriesProductTypeCategoryQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCategoriesUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
) {
  return ['categories', '/categories/{uuid}', toValue(params)] as const
}

export function getCategoriesUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesQueryKey() {
  return ['comparison_shopping_pages', '/comparison_shopping_pages'] as const
}

export function getComparisonShoppingPagesQueryOptions(
  options?: Parameters<typeof client.comparison_shopping_pages.get>[0],
) {
  return {
    queryKey: getComparisonShoppingPagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comparison_shopping_pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.comparison_shopping_pages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComparisonShoppingPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comparison_shopping_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getComparisonShoppingPagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comparison_shopping_pages.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesFindQueryKey(
  options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comparison_shopping_pages', '/comparison_shopping_pages/find', keyArgs] as const
}

export function getComparisonShoppingPagesFindQueryOptions(
  options?: Parameters<typeof client.comparison_shopping_pages.find.get>[0],
) {
  return {
    queryKey: getComparisonShoppingPagesFindQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comparison_shopping_pages.find.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.comparison_shopping_pages.find.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComparisonShoppingPagesFindQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getComparisonShoppingPagesFindQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comparison_shopping_pages.find.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
) {
  return ['comparison_shopping_pages', '/comparison_shopping_pages/{id}', toValue(params)] as const
}

export function getComparisonShoppingPagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['get']>[0],
) {
  return {
    queryKey: computed(() => getComparisonShoppingPagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comparison_shopping_pages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comparison_shopping_pages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComparisonShoppingPagesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getComparisonShoppingPagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comparison_shopping_pages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdListingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'comparison_shopping_pages',
    '/comparison_shopping_pages/{id}/listings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getComparisonShoppingPagesIdListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options: Parameters<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>[0],
) {
  return {
    queryKey: computed(() => getComparisonShoppingPagesIdListingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comparison_shopping_pages(toValue(params))
        .listings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.comparison_shopping_pages>['listings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getComparisonShoppingPagesIdListingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getComparisonShoppingPagesIdListingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comparison_shopping_pages(toValue(params))
          .listings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComparisonShoppingPagesIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
) {
  return [
    'comparison_shopping_pages',
    '/comparison_shopping_pages/{id}/reviews',
    toValue(params),
  ] as const
}

export function getComparisonShoppingPagesIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options?: Parameters<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getComparisonShoppingPagesIdReviewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comparison_shopping_pages(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comparison_shopping_pages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.comparison_shopping_pages>['reviews']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getComparisonShoppingPagesIdReviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getComparisonShoppingPagesIdReviewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comparison_shopping_pages(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).offer.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).offer.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCountriesQueryOptions(options?: Parameters<typeof client.countries.get>[0]) {
  return {
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.countries.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCspsQueryKey() {
  return ['csps', '/csps'] as const
}

export function getCspsQueryOptions(options?: Parameters<typeof client.csps.get>[0]) {
  return {
    queryKey: getCspsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.csps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCsps<
  TData = Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.csps.get>>, { error: null }>['data'],
          ReturnType<typeof getCspsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCspsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.csps.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCspsCategoriesQueryKey() {
  return ['csps', '/csps/categories'] as const
}

export function getCspsCategoriesQueryOptions(
  options?: Parameters<typeof client.csps.categories.get>[0],
) {
  return {
    queryKey: getCspsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.csps.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCspsCategories<
  TData = Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.csps.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCspsCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCspsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.csps.categories.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCspsFindQueryKey(options?: Parameters<typeof client.csps.find.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['csps', '/csps/find', keyArgs] as const
}

export function getCspsFindQueryOptions(options?: Parameters<typeof client.csps.find.get>[0]) {
  return {
    queryKey: getCspsFindQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.csps.find.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCspsFind<
  TData = Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.csps.find.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.csps.find.get>>, { error: null }>['data'],
          ReturnType<typeof getCspsFindQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.csps.find.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCspsFindQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.csps.find.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCspsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.csps>[0]>) {
  return ['csps', '/csps/{id}', toValue(params)] as const
}

export function getCspsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.csps>[0]>,
  options?: Parameters<ReturnType<typeof client.csps>['get']>[0],
) {
  return {
    queryKey: computed(() => getCspsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .csps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCspsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.csps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.csps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCspsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.csps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCspsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .csps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCuratedSetsSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.curated_sets>[0]>,
) {
  return ['curated_sets', '/curated_sets/{slug}', toValue(params)] as const
}

export function getCuratedSetsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.curated_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.curated_sets>['get']>[0],
) {
  return {
    queryKey: computed(() => getCuratedSetsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .curated_sets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.curated_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curated_sets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCuratedSetsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.curated_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCuratedSetsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .curated_sets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCurrenciesDisplayQueryKey() {
  return ['currencies', '/currencies/display'] as const
}

export function getCurrenciesDisplayQueryOptions(
  options?: Parameters<typeof client.currencies.display.get>[0],
) {
  return {
    queryKey: getCurrenciesDisplayQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.currencies.display.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.currencies.display.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.currencies.display.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCurrenciesDisplayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.display.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurrenciesDisplayQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.currencies.display.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCurrenciesListingQueryKey() {
  return ['currencies', '/currencies/listing'] as const
}

export function getCurrenciesListingQueryOptions(
  options?: Parameters<typeof client.currencies.listing.get>[0],
) {
  return {
    queryKey: getCurrenciesListingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.currencies.listing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.currencies.listing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.currencies.listing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCurrenciesListingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.currencies.listing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurrenciesListingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.currencies.listing.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeedbackFeedbackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
) {
  return ['feedback', '/feedback/{feedback_id}', toValue(params)] as const
}

export function getFeedbackFeedbackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
  options?: Parameters<ReturnType<typeof client.feedback>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeedbackFeedbackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .feedback(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeedbackFeedbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feedback>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedbackFeedbackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeedbackFeedbackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .feedback(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHandpickedSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.handpicked>[0]>,
  options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['handpicked', '/handpicked/{slug}', toValue(params), keyArgs] as const
}

export function getHandpickedSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.handpicked>[0]>,
  options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0],
) {
  return {
    queryKey: computed(() => getHandpickedSlugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .handpicked(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHandpickedSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.handpicked>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.handpicked>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHandpickedSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.handpicked>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHandpickedSlugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .handpicked(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingConditionsQueryKey() {
  return ['listing_conditions', '/listing_conditions'] as const
}

export function getListingConditionsQueryOptions(
  options?: Parameters<typeof client.listing_conditions.get>[0],
) {
  return {
    queryKey: getListingConditionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listing_conditions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listing_conditions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingConditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingConditionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing_conditions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingsQueryKey(options?: Parameters<typeof client.listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listings', '/listings', keyArgs] as const
}

export function getListingsQueryOptions(options?: Parameters<typeof client.listings.get>[0]) {
  return {
    queryKey: getListingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListings<
  TData = Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listings.get>>, { error: null }>['data'],
          ReturnType<typeof getListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listings.post>[0]
            options?: Parameters<typeof client.listings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getListingsAllQueryOptions(
  options?: Parameters<typeof client.listings.all.get>[0],
) {
  return {
    queryKey: getListingsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listings.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingsAll<
  TData = Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listings.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.listings.all.get>>, { error: null }>['data'],
          ReturnType<typeof getListingsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listings.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listings.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingsFacetsSellerLocationQueryKey() {
  return ['listings', '/listings/facets/seller_location'] as const
}

export function getListingsFacetsSellerLocationQueryOptions(
  options?: Parameters<typeof client.listings.facets.seller_location.get>[0],
) {
  return {
    queryKey: getListingsFacetsSellerLocationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listings.facets.seller_location.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listings.facets.seller_location.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsFacetsSellerLocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getListingsFacetsSellerLocationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listings.facets.seller_location.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingsIdNegotiationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{id}/negotiation', toValue(params)] as const
}

export function getListingsIdNegotiationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['negotiation']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsIdNegotiationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .negotiation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['negotiation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsIdNegotiationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsIdNegotiationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .negotiation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client.listings(toValue(params)).offer.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getListingsListingIdBumpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{listing_id}/bump', toValue(params)] as const
}

export function getListingsListingIdBumpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['bump']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsListingIdBumpQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .bump.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['bump']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsListingIdBumpQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsListingIdBumpQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .bump.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.listings>['bump']>[0]>,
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
      const { data, error } = await client
        .listings(toValue(params))
        .bump(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.listings>['bump']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client
        .listings(toValue(params))
        .conversations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getListingsListingIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{listing_id}/images', toValue(params)] as const
}

export function getListingsListingIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsListingIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsListingIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsListingIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.listings>['images']>[0]>,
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
      const { data, error } = await client
        .listings(toValue(params))
        .images(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.listings>['images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getListingsListingIdSalesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{listing_id}/sales', toValue(params)] as const
}

export function getListingsListingIdSalesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['sales']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsListingIdSalesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .sales.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['sales']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsListingIdSalesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsListingIdSalesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .sales.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingsSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{slug}', toValue(params)] as const
}

export function getListingsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListingsSlugMutationKey() {
  return ['listings', '/listings/{slug}', 'PUT'] as const
}

export function getPutListingsSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client.listings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListingsSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client.listings(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getListingsSlugEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{slug}/edit', toValue(params)] as const
}

export function getListingsSlugEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsSlugEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .edit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsSlugEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listings>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingsSlugEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client.listings(toValue(params)).flag.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getListingsSlugReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{slug}/reviews', toValue(params)] as const
}

export function getListingsSlugReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsSlugReviewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsSlugReviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsSlugReviewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>) {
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
      const { data, error } = await client.listings(toValue(params)).reviews.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
) {
  return ['listings', '/listings/{slug}/similar_listings', toValue(params)] as const
}

export function getListingsSlugSimilarListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.listings>['similar_listings']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingsSlugSimilarListingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .listings(toValue(params))
        .similar_listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listings>['similar_listings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingsSlugSimilarListingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListingsSlugSimilarListingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .listings(toValue(params))
          .similar_listings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyAccountQueryKey() {
  return ['my', '/my/account'] as const
}

export function getMyAccountQueryOptions(options?: Parameters<typeof client.my.account.get>[0]) {
  return {
    queryKey: getMyAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyAccount<
  TData = Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.account.get>>, { error: null }>['data'],
          ReturnType<typeof getMyAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.account.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.my.account.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.my.account.put>[0]
            options?: Parameters<typeof client.my.account.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getMyAddressesQueryOptions(
  options?: Parameters<typeof client.my.addresses.get>[0],
) {
  return {
    queryKey: getMyAddressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.addresses.get>>, { error: null }>['data'],
          ReturnType<typeof getMyAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyAddressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.addresses.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.my.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.my.addresses.post>[0]
            options?: Parameters<typeof client.my.addresses.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.addresses>[0]>) {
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
      const { data, error } = await client.my.addresses(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.addresses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.addresses>[0]>) {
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
      const { data, error } = await client.my.addresses(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.addresses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyConversationsQueryOptions(
  options?: Parameters<typeof client.my.conversations.get>[0],
) {
  return {
    queryKey: getMyConversationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyConversations<
  TData = Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.conversations.get>>, { error: null }>['data'],
          ReturnType<typeof getMyConversationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyConversationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.conversations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.conversations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.my.conversations.post>[0]
            options?: Parameters<typeof client.my.conversations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>) {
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
      const { data, error } = await client.my
        .conversations(toValue(params))
        .messages.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>,
) {
  return ['my', '/my/conversations/{id}', toValue(params)] as const
}

export function getMyConversationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.my.conversations>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyConversationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my
        .conversations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.conversations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyConversationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMyConversationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my
          .conversations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>) {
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
      const { data, error } = await client.my.conversations(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyCountsQueryOptions(options?: Parameters<typeof client.my.counts.get>[0]) {
  return {
    queryKey: getMyCountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyCounts<
  TData = Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.counts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.counts.get>>, { error: null }>['data'],
          ReturnType<typeof getMyCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyCountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.counts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.curated_set.product>[0]>) {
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
      const { data, error } = await client.my.curated_set
        .product(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.curated_set.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.curated_set.product>[0]>) {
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
      const { data, error } = await client.my.curated_set
        .product(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.curated_set.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyFeedQueryOptions(options?: Parameters<typeof client.my.feed.get>[0]) {
  return {
    queryKey: getMyFeedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyFeed<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.feed.get>>, { error: null }>['data'],
          ReturnType<typeof getMyFeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFeedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.feed.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFeedCustomizeQueryKey() {
  return ['my', '/my/feed/customize'] as const
}

export function getMyFeedCustomizeQueryOptions(
  options?: Parameters<typeof client.my.feed.customize.get>[0],
) {
  return {
    queryKey: getMyFeedCustomizeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.feed.customize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.feed.customize.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.feed.customize.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFeedCustomizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.customize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFeedCustomizeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.feed.customize.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFeedGridQueryKey() {
  return ['my', '/my/feed/grid'] as const
}

export function getMyFeedGridQueryOptions(options?: Parameters<typeof client.my.feed.grid.get>[0]) {
  return {
    queryKey: getMyFeedGridQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.feed.grid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyFeedGrid<
  TData = Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feed.grid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.feed.grid.get>>, { error: null }>['data'],
          ReturnType<typeof getMyFeedGridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feed.grid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFeedGridQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.feed.grid.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFeedbackReceivedQueryKey() {
  return ['my', '/my/feedback/received'] as const
}

export function getMyFeedbackReceivedQueryOptions(
  options?: Parameters<typeof client.my.feedback.received.get>[0],
) {
  return {
    queryKey: getMyFeedbackReceivedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.feedback.received.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.feedback.received.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.feedback.received.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFeedbackReceivedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.received.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFeedbackReceivedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.feedback.received.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFeedbackSentQueryKey() {
  return ['my', '/my/feedback/sent'] as const
}

export function getMyFeedbackSentQueryOptions(
  options?: Parameters<typeof client.my.feedback.sent.get>[0],
) {
  return {
    queryKey: getMyFeedbackSentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.feedback.sent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyFeedbackSent<
  TData = Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.feedback.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.feedback.sent.get>>, { error: null }>['data'],
          ReturnType<typeof getMyFeedbackSentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.feedback.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFeedbackSentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.feedback.sent.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFollowsQueryKey() {
  return ['my', '/my/follows'] as const
}

export function getMyFollowsQueryOptions(options?: Parameters<typeof client.my.follows.get>[0]) {
  return {
    queryKey: getMyFollowsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyFollows<
  TData = Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.follows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.follows.get>>, { error: null }>['data'],
          ReturnType<typeof getMyFollowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFollowsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyFollowsArticlesQueryKey() {
  return ['my', '/my/follows/articles'] as const
}

export function getMyFollowsArticlesQueryOptions(
  options?: Parameters<typeof client.my.follows.articles.get>[0],
) {
  return {
    queryKey: getMyFollowsArticlesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.follows.articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.follows.articles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFollowsArticlesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows.articles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>,
) {
  return ['my', '/my/follows/brands/{slug}', toValue(params)] as const
}

export function getMyFollowsBrandsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>,
  options?: Parameters<ReturnType<typeof client.my.follows.brands>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsBrandsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .brands(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.brands>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsBrandsSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyFollowsBrandsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .brands(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>) {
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
      const { data, error } = await client.my.follows.brands(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>) {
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
      const { data, error } = await client.my.follows.brands(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.brands>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
) {
  return [
    'my',
    '/my/follows/categories/{category}/{subcategory}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMyFollowsCategoriesCategorySubcategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsCategoriesCategorySubcategoryQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .categories(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsCategoriesCategorySubcategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyFollowsCategoriesCategorySubcategoryQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .categories(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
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
        .categories(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.my.follows.categories>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.my.follows.categories>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.my.follows.categories>>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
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
        .categories(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.my.follows.categories>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
) {
  return ['my', '/my/follows/categories/{identifier}', toValue(params)] as const
}

export function getMyFollowsCategoriesIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.my.follows.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsCategoriesIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsCategoriesIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyFollowsCategoriesIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>) {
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
      const { data, error } = await client.my.follows
        .categories(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>) {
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
      const { data, error } = await client.my.follows
        .categories(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>) {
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
      const { data, error } = await client.my.follows
        .categories(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>,
) {
  return ['my', '/my/follows/collections/{slug}', toValue(params)] as const
}

export function getMyFollowsCollectionsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.my.follows.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsCollectionsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsCollectionsSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyFollowsCollectionsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>) {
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
      const { data, error } = await client.my.follows
        .collections(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>) {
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
      const { data, error } = await client.my.follows
        .collections(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>,
) {
  return ['my', '/my/follows/handpicked/{slug}', toValue(params)] as const
}

export function getMyFollowsHandpickedSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>,
  options?: Parameters<ReturnType<typeof client.my.follows.handpicked>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsHandpickedSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .handpicked(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.handpicked>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsHandpickedSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyFollowsHandpickedSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .handpicked(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>) {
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
      const { data, error } = await client.my.follows
        .handpicked(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>) {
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
      const { data, error } = await client.my.follows
        .handpicked(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.handpicked>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyFollowsSearchQueryOptions(
  options?: Parameters<typeof client.my.follows.search.get>[0],
) {
  return {
    queryKey: getMyFollowsSearchQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.follows.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.follows.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.follows.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyFollowsSearchQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.follows.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.my.follows.search.post>[0]
            options?: Parameters<typeof client.my.follows.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>,
) {
  return ['my', '/my/follows/shops/{slug}', toValue(params)] as const
}

export function getMyFollowsShopsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.my.follows.shops>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyFollowsShopsSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.follows
        .shops(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.follows.shops>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyFollowsShopsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.follows.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMyFollowsShopsSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.follows
          .shops(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>) {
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
      const { data, error } = await client.my.follows.shops(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>) {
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
      const { data, error } = await client.my.follows.shops(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows.shops>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>) {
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
      const { data, error } = await client.my.follows(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>) {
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
      const { data, error } = await client.my.follows(toValue(params)).alert.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>) {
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
      const { data, error } = await client.my.follows(toValue(params)).alert.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.follows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyListingsQueryOptions(options?: Parameters<typeof client.my.listings.get>[0]) {
  return {
    queryKey: getMyListingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyListings<
  TData = Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.listings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.listings.get>>, { error: null }>['data'],
          ReturnType<typeof getMyListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyListingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.listings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyListingsDraftsQueryKey(
  options?: Parameters<typeof client.my.listings.drafts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/listings/drafts', keyArgs] as const
}

export function getMyListingsDraftsQueryOptions(
  options?: Parameters<typeof client.my.listings.drafts.get>[0],
) {
  return {
    queryKey: getMyListingsDraftsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.listings.drafts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.listings.drafts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.listings.drafts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyListingsDraftsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.drafts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyListingsDraftsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.listings.drafts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyListingsNegotiationsQueryKey(
  options?: Parameters<typeof client.my.listings.negotiations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/listings/negotiations', keyArgs] as const
}

export function getMyListingsNegotiationsQueryOptions(
  options?: Parameters<typeof client.my.listings.negotiations.get>[0],
) {
  return {
    queryKey: getMyListingsNegotiationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.listings.negotiations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.listings.negotiations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyListingsNegotiationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.listings.negotiations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyListingsNegotiationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.listings.negotiations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.listings>[0]>) {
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
      const { data, error } = await client.my.listings(toValue(params)).state.end.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyListsQueryOptions(options?: Parameters<typeof client.my.lists.get>[0]) {
  return {
    queryKey: getMyListsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyLists<
  TData = Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getMyListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyListsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.lists.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyNegotiationsBuyingQueryKey(
  options?: Parameters<typeof client.my.negotiations.buying.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['my', '/my/negotiations/buying', keyArgs] as const
}

export function getMyNegotiationsBuyingQueryOptions(
  options?: Parameters<typeof client.my.negotiations.buying.get>[0],
) {
  return {
    queryKey: getMyNegotiationsBuyingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.negotiations.buying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.negotiations.buying.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyNegotiationsBuyingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.negotiations.buying.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyNegotiationsBuyingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.negotiations.buying.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyNegotiationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
) {
  return ['my', '/my/negotiations/{id}', toValue(params)] as const
}

export function getMyNegotiationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
  options?: Parameters<ReturnType<typeof client.my.negotiations>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyNegotiationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my
        .negotiations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.negotiations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyNegotiationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.negotiations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMyNegotiationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my
          .negotiations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>) {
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
      const { data, error } = await client.my
        .negotiations(toValue(params))
        .accept.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>) {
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
      const { data, error } = await client.my
        .negotiations(toValue(params))
        .counter.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>) {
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
      const { data, error } = await client.my
        .negotiations(toValue(params))
        .decline.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.negotiations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyOrdersAwaitingFeedbackQueryOptions(
  options?: Parameters<typeof client.my.orders.awaiting_feedback.get>[0],
) {
  return {
    queryKey: getMyOrdersAwaitingFeedbackQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.awaiting_feedback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.awaiting_feedback.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersAwaitingFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.awaiting_feedback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyOrdersAwaitingFeedbackQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.awaiting_feedback.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersBuyingAllQueryKey() {
  return ['my', '/my/orders/buying/all'] as const
}

export function getMyOrdersBuyingAllQueryOptions(
  options?: Parameters<typeof client.my.orders.buying.all.get>[0],
) {
  return {
    queryKey: getMyOrdersBuyingAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.buying.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.buying.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersBuyingAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyOrdersBuyingAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.buying.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersBuyingByUuidUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying.by_uuid>[0]>,
) {
  return ['my', '/my/orders/buying/by_uuid/{uuid}', toValue(params)] as const
}

export function getMyOrdersBuyingByUuidUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying.by_uuid>[0]>,
  options?: Parameters<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyOrdersBuyingByUuidUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.buying
        .by_uuid(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying.by_uuid>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.buying.by_uuid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersBuyingByUuidUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyOrdersBuyingByUuidUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.buying
          .by_uuid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersBuyingUnpaidQueryKey() {
  return ['my', '/my/orders/buying/unpaid'] as const
}

export function getMyOrdersBuyingUnpaidQueryOptions(
  options?: Parameters<typeof client.my.orders.buying.unpaid.get>[0],
) {
  return {
    queryKey: getMyOrdersBuyingUnpaidQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.buying.unpaid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.buying.unpaid.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersBuyingUnpaidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.buying.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyOrdersBuyingUnpaidQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.buying.unpaid.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersBuyingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying>[0]>,
) {
  return ['my', '/my/orders/buying/{id}', toValue(params)] as const
}

export function getMyOrdersBuyingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying>[0]>,
  options?: Parameters<ReturnType<typeof client.my.orders.buying>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyOrdersBuyingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders
        .buying(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.buying>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersBuyingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.buying>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMyOrdersBuyingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders
          .buying(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying>[0]>) {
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
        .buying(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.buying>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.my.orders.buying>['mark_received']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.my.orders.buying>['mark_received']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.my.orders.buying>['mark_received']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getMyOrdersSellingAllQueryOptions(
  options?: Parameters<typeof client.my.orders.selling.all.get>[0],
) {
  return {
    queryKey: getMyOrdersSellingAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.selling.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyOrdersSellingAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.selling.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersSellingAwaitingShipmentQueryKey() {
  return ['my', '/my/orders/selling/awaiting_shipment'] as const
}

export function getMyOrdersSellingAwaitingShipmentQueryOptions(
  options?: Parameters<typeof client.my.orders.selling.awaiting_shipment.get>[0],
) {
  return {
    queryKey: getMyOrdersSellingAwaitingShipmentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.selling.awaiting_shipment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.awaiting_shipment.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingAwaitingShipmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMyOrdersSellingAwaitingShipmentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.selling.awaiting_shipment.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersSellingBuyerHistoryBuyerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.buyer_history>[0]>,
) {
  return ['my', '/my/orders/selling/buyer_history/{buyer_id}', toValue(params)] as const
}

export function getMyOrdersSellingBuyerHistoryBuyerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.buyer_history>[0]>,
  options?: Parameters<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyOrdersSellingBuyerHistoryBuyerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.selling
        .buyer_history(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.buyer_history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.buyer_history>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingBuyerHistoryBuyerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyOrdersSellingBuyerHistoryBuyerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.selling
          .buyer_history(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersSellingByUuidUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.by_uuid>[0]>,
) {
  return ['my', '/my/orders/selling/by_uuid/{uuid}', toValue(params)] as const
}

export function getMyOrdersSellingByUuidUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.by_uuid>[0]>,
  options?: Parameters<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyOrdersSellingByUuidUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.selling
        .by_uuid(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling.by_uuid>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling.by_uuid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingByUuidUuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyOrdersSellingByUuidUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.selling
          .by_uuid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersSellingUnpaidQueryKey() {
  return ['my', '/my/orders/selling/unpaid'] as const
}

export function getMyOrdersSellingUnpaidQueryOptions(
  options?: Parameters<typeof client.my.orders.selling.unpaid.get>[0],
) {
  return {
    queryKey: getMyOrdersSellingUnpaidQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders.selling.unpaid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.orders.selling.unpaid.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingUnpaidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.orders.selling.unpaid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyOrdersSellingUnpaidQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders.selling.unpaid.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyOrdersSellingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
) {
  return ['my', '/my/orders/selling/{id}', toValue(params)] as const
}

export function getMyOrdersSellingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
  options?: Parameters<ReturnType<typeof client.my.orders.selling>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyOrdersSellingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.orders
        .selling(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.orders.selling>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyOrdersSellingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.my.orders.selling>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMyOrdersSellingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.orders
          .selling(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>) {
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
        .selling(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.my.orders.selling>['mark_picked_up']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>) {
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
      const { data, error } = await client.my.orders
        .selling(toValue(params))
        .ship.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>) {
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
        .selling(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.orders.selling>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyPaymentsSellingQueryOptions(
  options?: Parameters<typeof client.my.payments.selling.get>[0],
) {
  return {
    queryKey: getMyPaymentsSellingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.payments.selling.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.payments.selling.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.payments.selling.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyPaymentsSellingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payments.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyPaymentsSellingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.payments.selling.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyPaymentsSellingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.payments.selling>[0]>,
) {
  return ['my', '/my/payments/selling/{id}', toValue(params)] as const
}

export function getMyPaymentsSellingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.payments.selling>[0]>,
  options?: Parameters<ReturnType<typeof client.my.payments.selling>['get']>[0],
) {
  return {
    queryKey: computed(() => getMyPaymentsSellingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.payments
        .selling(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.payments.selling>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.payments.selling>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyPaymentsSellingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyPaymentsSellingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.payments
          .selling(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyPayoutsQueryKey() {
  return ['my', '/my/payouts'] as const
}

export function getMyPayoutsQueryOptions(options?: Parameters<typeof client.my.payouts.get>[0]) {
  return {
    queryKey: getMyPayoutsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.payouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyPayouts<
  TData = Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.payouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.payouts.get>>, { error: null }>['data'],
          ReturnType<typeof getMyPayoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.payouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyPayoutsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.payouts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyPayoutsIdLineItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.my.payouts>[0]>,
) {
  return ['my', '/my/payouts/{id}/line_items', toValue(params)] as const
}

export function getMyPayoutsIdLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.my.payouts>[0]>,
  options?: Parameters<ReturnType<typeof client.my.payouts>['line_items']['get']>[0],
) {
  return {
    queryKey: computed(() => getMyPayoutsIdLineItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my
        .payouts(toValue(params))
        .line_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.payouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.my.payouts>['line_items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyPayoutsIdLineItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMyPayoutsIdLineItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my
          .payouts(toValue(params))
          .line_items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyRefundRequestsSellingQueryKey() {
  return ['my', '/my/refund_requests/selling'] as const
}

export function getMyRefundRequestsSellingQueryOptions(
  options?: Parameters<typeof client.my.refund_requests.selling.get>[0],
) {
  return {
    queryKey: getMyRefundRequestsSellingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.refund_requests.selling.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.refund_requests.selling.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyRefundRequestsSellingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.refund_requests.selling.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyRefundRequestsSellingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.refund_requests.selling.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.refund_requests.selling>[0]>) {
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
      const { data, error } = await client.my.refund_requests
        .selling(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.refund_requests.selling>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMyViewedListingsQueryOptions(
  options?: Parameters<typeof client.my.viewed_listings.get>[0],
) {
  return {
    queryKey: getMyViewedListingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.viewed_listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.my.viewed_listings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.my.viewed_listings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMyViewedListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.viewed_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyViewedListingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.viewed_listings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMyWishlistQueryKey() {
  return ['my', '/my/wishlist'] as const
}

export function getMyWishlistQueryOptions(options?: Parameters<typeof client.my.wishlist.get>[0]) {
  return {
    queryKey: getMyWishlistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.my.wishlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMyWishlist<
  TData = Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.my.wishlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.my.wishlist.get>>, { error: null }>['data'],
          ReturnType<typeof getMyWishlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.my.wishlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMyWishlistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.my.wishlist.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.wishlist>[0]>) {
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
      const { data, error } = await client.my.wishlist(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.wishlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.my.wishlist>[0]>) {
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
      const { data, error } = await client.my.wishlist(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.my.wishlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrdersOrderIdFeedbackBuyerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
) {
  return ['orders', '/orders/{order_id}/feedback/buyer', toValue(params)] as const
}

export function getOrdersOrderIdFeedbackBuyerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.orders>['feedback']['buyer']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrdersOrderIdFeedbackBuyerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orders(toValue(params))
        .feedback.buyer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['buyer']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrdersOrderIdFeedbackBuyerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrdersOrderIdFeedbackBuyerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orders(toValue(params))
          .feedback.buyer.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>) {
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
      const { data, error } = await client
        .orders(toValue(params))
        .feedback.buyer.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
) {
  return ['orders', '/orders/{order_id}/feedback/seller', toValue(params)] as const
}

export function getOrdersOrderIdFeedbackSellerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.orders>['feedback']['seller']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrdersOrderIdFeedbackSellerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orders(toValue(params))
        .feedback.seller.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orders>['feedback']['seller']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrdersOrderIdFeedbackSellerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrdersOrderIdFeedbackSellerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orders(toValue(params))
          .feedback.seller.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>) {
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
      const { data, error } = await client
        .orders(toValue(params))
        .feedback.seller.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentMethodsQueryOptions(
  options?: Parameters<typeof client.payment_methods.get>[0],
) {
  return {
    queryKey: getPaymentMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentMethods<
  TData = Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payment_methods.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment_methods.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPriceguideIdTransactionsSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.priceguide>[0]>,
  options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['priceguide', '/priceguide/{id}/transactions/summary', toValue(params), keyArgs] as const
}

export function getPriceguideIdTransactionsSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.priceguide>[0]>,
  options?: Parameters<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getPriceguideIdTransactionsSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .priceguide(toValue(params))
        .transactions.summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.priceguide>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.priceguide>['transactions']['summary']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPriceguideIdTransactionsSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPriceguideIdTransactionsSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .priceguide(toValue(params))
          .transactions.summary.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsReviewsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.reviews>[0]>,
) {
  return ['products', '/products/reviews/{id}', toValue(params)] as const
}

export function getProductsReviewsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.reviews>[0]>,
  options?: Parameters<ReturnType<typeof client.products.reviews>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsReviewsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .reviews(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.products.reviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.reviews>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsReviewsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsReviewsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .reviews(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.products.reviews>[0]>) {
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
      const { data, error } = await client.products.reviews(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.products.reviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProductsSlugReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{slug}/reviews', toValue(params)] as const
}

export function getProductsSlugReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsSlugReviewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsSlugReviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProductsSlugReviewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>) {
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
      const { data, error } = await client.products(toValue(params)).reviews.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSalesReverbQueryOptions(
  options?: Parameters<typeof client.sales.reverb.get>[0],
) {
  return {
    queryKey: getSalesReverbQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales.reverb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesReverb<
  TData = Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.reverb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales.reverb.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesReverbQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.reverb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesReverbQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales.reverb.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSalesSellerQueryKey() {
  return ['sales', '/sales/seller'] as const
}

export function getSalesSellerQueryOptions(
  options?: Parameters<typeof client.sales.seller.get>[0],
) {
  return {
    queryKey: getSalesSellerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales.seller.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesSeller<
  TData = Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.seller.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales.seller.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesSellerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.seller.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesSellerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales.seller.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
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
      const { data, error } = await client.sales(toValue(params)).listings.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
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
      const { data, error } = await client.sales(toValue(params)).listings.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSalesSlugQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>) {
  return ['sales', '/sales/{slug}', toValue(params)] as const
}

export function getSalesSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  return {
    queryKey: computed(() => getSalesSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sales(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSalesSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sales>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSalesSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSalesSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sales(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShippingProvidersQueryKey() {
  return ['shipping', '/shipping/providers'] as const
}

export function getShippingProvidersQueryOptions(
  options?: Parameters<typeof client.shipping.providers.get>[0],
) {
  return {
    queryKey: getShippingProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipping.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipping.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shipping.providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShippingProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShippingProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipping.providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShippingRegionsQueryKey() {
  return ['shipping', '/shipping/regions'] as const
}

export function getShippingRegionsQueryOptions(
  options?: Parameters<typeof client.shipping.regions.get>[0],
) {
  return {
    queryKey: getShippingRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipping.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShippingRegions<
  TData = Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipping.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shipping.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getShippingRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipping.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShippingRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipping.regions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopQueryKey() {
  return ['shop', '/shop'] as const
}

export function getShopQueryOptions(options?: Parameters<typeof client.shop.get>[0]) {
  return {
    queryKey: getShopQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shop.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShop<
  TData = Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shop.get>>, { error: null }>['data'],
          ReturnType<typeof getShopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShopQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shop.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shop.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shop.put>[0]
            options?: Parameters<typeof client.shop.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getShopListingConditionsQueryOptions(
  options?: Parameters<typeof client.shop.listing_conditions.get>[0],
) {
  return {
    queryKey: getShopListingConditionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shop.listing_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shop.listing_conditions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopListingConditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.listing_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShopListingConditionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shop.listing_conditions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopPaymentMethodsQueryKey() {
  return ['shop', '/shop/payment_methods'] as const
}

export function getShopPaymentMethodsQueryOptions(
  options?: Parameters<typeof client.shop.payment_methods.get>[0],
) {
  return {
    queryKey: getShopPaymentMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shop.payment_methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shop.payment_methods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.payment_methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShopPaymentMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shop.payment_methods.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopVacationQueryKey() {
  return ['shop', '/shop/vacation'] as const
}

export function getShopVacationQueryOptions(
  options?: Parameters<typeof client.shop.vacation.get>[0],
) {
  return {
    queryKey: getShopVacationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shop.vacation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShopVacation<
  TData = Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shop.vacation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shop.vacation.get>>, { error: null }>['data'],
          ReturnType<typeof getShopVacationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shop.vacation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShopVacationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shop.vacation.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shop.vacation.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.shop.vacation.post>[0]
            options?: Parameters<typeof client.shop.vacation.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shop.vacation.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.shop.vacation.delete>[0]
            options?: Parameters<typeof client.shop.vacation.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getShopsIdStorefrontsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
) {
  return ['shops', '/shops/{id}/storefronts', toValue(params)] as const
}

export function getShopsIdStorefrontsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['storefronts']['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsIdStorefrontsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .storefronts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['storefronts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsIdStorefrontsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['storefronts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShopsIdStorefrontsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .storefronts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopsShopIdShippingProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
) {
  return ['shops', '/shops/{shop_id}/shipping_profiles', toValue(params)] as const
}

export function getShopsShopIdShippingProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['shipping_profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsShopIdShippingProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .shipping_profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['shipping_profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsShopIdShippingProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShopsShopIdShippingProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .shipping_profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopsSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shops', '/shops/{slug}', toValue(params), keyArgs] as const
}

export function getShopsSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsSlugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShopsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShopsSlugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopsSlugFeedbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
) {
  return ['shops', '/shops/{slug}/feedback', toValue(params)] as const
}

export function getShopsSlugFeedbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsSlugFeedbackQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsSlugFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shops>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShopsSlugFeedbackQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .feedback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopsSlugFeedbackBuyerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
) {
  return ['shops', '/shops/{slug}/feedback/buyer', toValue(params)] as const
}

export function getShopsSlugFeedbackBuyerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['buyer']['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsSlugFeedbackBuyerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .feedback.buyer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['buyer']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsSlugFeedbackBuyerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShopsSlugFeedbackBuyerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .feedback.buyer.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShopsSlugFeedbackSellerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
) {
  return ['shops', '/shops/{slug}/feedback/seller', toValue(params)] as const
}

export function getShopsSlugFeedbackSellerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: Parameters<ReturnType<typeof client.shops>['feedback']['seller']['get']>[0],
) {
  return {
    queryKey: computed(() => getShopsSlugFeedbackSellerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shops(toValue(params))
        .feedback.seller.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shops>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shops>['feedback']['seller']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShopsSlugFeedbackSellerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShopsSlugFeedbackSellerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shops(toValue(params))
          .feedback.seller.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWantsQueryKey() {
  return ['wants', '/wants'] as const
}

export function getWantsQueryOptions(options?: Parameters<typeof client.wants.get>[0]) {
  return {
    queryKey: getWantsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWants<
  TData = Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wants.get>>, { error: null }>['data'],
          ReturnType<typeof getWantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWantsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWantsIdMutationKey() {
  return ['wants', '/wants/{id}', 'PUT'] as const
}

export function getPutWantsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wants>[0]>) {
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
      const { data, error } = await client.wants(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.wants>[0]>) {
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
      const { data, error } = await client.wants(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWantsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wants>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getWebhooksRegistrationsQueryOptions(
  options?: Parameters<typeof client.webhooks.registrations.get>[0],
) {
  return {
    queryKey: getWebhooksRegistrationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webhooks.registrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksRegistrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksRegistrationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.registrations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.registrations>[0]>,
) {
  return ['webhooks', '/webhooks/registrations/{id}', toValue(params)] as const
}

export function getWebhooksRegistrationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.registrations>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks.registrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksRegistrationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks
        .registrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.registrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks.registrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksRegistrationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWebhooksRegistrationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks
          .registrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.registrations>[0]>) {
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
      const { data, error } = await client.webhooks
        .registrations(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
