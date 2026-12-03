import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getEcosystemsKey() {
  return ['ecosystems'] as const
}

export function getEcosystemsEcosystemIdQueryKey(params: Parameters<typeof client.ecosystems>[0]) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}', params] as const
}

export function getEcosystemsEcosystemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCategoriesQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCategoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCategoriesIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCategoriesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/categories/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCategoriesIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCollectionsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCollectionsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCollectionsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/collections/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdCollectionsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdListingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdListingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdListingsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdListingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdListingsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .listings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdListingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdListingsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdProductsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products', params] as const
}

export function getEcosystemsEcosystemIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdProductsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdProductsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdProductsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/products/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEcosystemsEcosystemIdProductsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ecosystems>[0],
  params2: () => Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEcosystemsEcosystemIdProductsIdListingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}
