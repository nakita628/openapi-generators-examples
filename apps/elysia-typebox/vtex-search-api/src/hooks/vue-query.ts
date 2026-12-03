import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getBuscaautocompleteKey() {
  return ['buscaautocomplete'] as const
}

export function getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.category>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pub/facets/category/{categoryId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiCatalogSystemPubFacetsCategoryCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.category>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.facets
        .category(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubFacetsCategoryCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.category>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .category(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubFacetsSearchTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.search>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/facets/search/{term}', toValue(params), keyArgs] as const
}

export function getApiCatalogSystemPubFacetsSearchTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.search>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubFacetsSearchTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.facets
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubFacetsSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.facets.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubFacetsSearchTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubFacetsSearchTermQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/accessories/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .accessories(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingAccessoriesProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.accessories
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.accessories
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .accessories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/showtogether/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .showtogether(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingShowtogetherProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.showtogether
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.showtogether
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .showtogether(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/similars/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .similars(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingSimilarsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.similars
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.similars
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .similars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/suggestions/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .suggestions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingSuggestionsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.suggestions
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.suggestions
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .suggestions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought>[0]
  >,
  options: Parameters<
    ReturnType<
      typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whoboughtalsobought(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whoboughtalsobought(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whosawalsobought(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsobought(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whosawalsosaw(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsosaw(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsOffersProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
) {
  return ['api', '/api/catalog_system/pub/products/offers/{productId}', toValue(params)] as const
}

export function getApiCatalogSystemPubProductsOffersProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubProductsOffersProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .offers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsOffersProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubProductsOffersProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .offers(toValue(params))
        .sku(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsOffersProductIdSkuSkuId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.offers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(toValue(params))
          .sku(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsSearchQueryKey(
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/products/search', keyArgs] as const
}

export function getApiCatalogSystemPubProductsSearchQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPubProductsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCatalogSystemPubProductsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/search/{product-text-link}/p',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsSearchProductTextLinkPQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .search(toValue(params))
        .p.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsSearchProductTextLinkP<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(toValue(params))
          .p.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsSearchSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
) {
  return ['api', '/api/catalog_system/pub/products/search/{search}', toValue(params)] as const
}

export function getApiCatalogSystemPubProductsSearchSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubProductsSearchSearchQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCatalogSystemPubProductsSearchSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsSearchSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubProductsSearchSearchQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBuscaautocompleteQueryKey(
  options: Parameters<typeof client.buscaautocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buscaautocomplete', '/buscaautocomplete', keyArgs] as const
}

export function getBuscaautocompleteQueryOptions(
  options: Parameters<typeof client.buscaautocomplete.get>[0],
) {
  return {
    queryKey: getBuscaautocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.buscaautocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBuscaautocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buscaautocomplete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuscaautocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.buscaautocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBuscaautocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.buscaautocomplete.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
