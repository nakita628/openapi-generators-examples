import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getBuscaautocompleteKey() {
  return ['buscaautocomplete'] as const
}

export function getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/facets/category/{categoryId}', params, keyArgs] as const
}

export function getApiCatalogSystemPubFacetsCategoryCategoryIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.facets
        .category(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubFacetsCategoryCategoryId<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubFacetsCategoryCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubFacetsCategoryCategoryIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubFacetsSearchTermQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/facets/search/{term}', params, keyArgs] as const
}

export function getApiCatalogSystemPubFacetsSearchTermQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubFacetsSearchTermQueryKey>
  >({
    queryKey: getApiCatalogSystemPubFacetsSearchTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.facets
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubFacetsSearchTerm<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubFacetsSearchTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubFacetsSearchTermQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/accessories/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .accessories(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingAccessoriesProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.accessories
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/showtogether/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .showtogether(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingShowtogetherProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.showtogether
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/similars/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .similars(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingSimilarsProductId<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/suggestions/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .suggestions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingSuggestionsProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.suggestions
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryOptions<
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
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
  options: Parameters<
    ReturnType<
      typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey
    >
  >({
    queryKey:
      getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whoboughtalsobought(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryOptions<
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
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whosawalsobought(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.crossselling
        .whosawalsosaw(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId<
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
  params: () => Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsOffersProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
) {
  return ['api', '/api/catalog_system/pub/products/offers/{productId}', params] as const
}

export function getApiCatalogSystemPubProductsOffersProductIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsOffersProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .offers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsOffersProductId<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsOffersProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
    params,
    params2,
  ] as const
}

export function getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .offers(params)
        .sku(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsOffersProductIdSkuSkuId<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsSearchQueryKey(
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/products/search', keyArgs] as const
}

export function getApiCatalogSystemPubProductsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsSearchQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubProductsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsSearchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
) {
  return ['api', '/api/catalog_system/pub/products/search/{product-text-link}/p', params] as const
}

export function getApiCatalogSystemPubProductsSearchProductTextLinkPQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .search(params)
        .p.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsSearchProductTextLinkP<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiCatalogSystemPubProductsSearchProductTextLinkPQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsSearchProductTextLinkPQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsSearchSearchQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
) {
  return ['api', '/api/catalog_system/pub/products/search/{search}', params] as const
}

export function getApiCatalogSystemPubProductsSearchSearchQueryOptions<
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
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsSearchSearchQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsSearchSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsSearchSearch<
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
  params: () => Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubProductsSearchSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsSearchSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBuscaautocompleteQueryKey(
  options: Parameters<typeof client.buscaautocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buscaautocomplete', '/buscaautocomplete', keyArgs] as const
}

export function getBuscaautocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buscaautocomplete.get>>['error'], null>,
>(options: Parameters<typeof client.buscaautocomplete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.buscaautocomplete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuscaautocompleteQueryKey>
  >({
    queryKey: getBuscaautocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.buscaautocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBuscaautocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buscaautocomplete.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.buscaautocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuscaautocompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.buscaautocomplete.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBuscaautocompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
