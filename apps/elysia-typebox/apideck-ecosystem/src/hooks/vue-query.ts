import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getEcosystemsKey() {
  return ['ecosystems'] as const
}

export function getEcosystemsEcosystemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}', toValue(params)] as const
}

export function getEcosystemsEcosystemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories', toValue(params), keyArgs] as const
}

export function getEcosystemsEcosystemIdCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdCategoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdCategoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .categories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
) {
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/categories/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcosystemsEcosystemIdCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdCategoriesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .categories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCategoriesId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdCategoriesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .categories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/categories/{id}/listings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .categories(toValue(params2))
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCategoriesIdListings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .categories(toValue(params2))
          .listings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections', toValue(params), keyArgs] as const
}

export function getEcosystemsEcosystemIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdCollectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
) {
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/collections/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcosystemsEcosystemIdCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdCollectionsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .collections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCollectionsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdCollectionsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .collections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/collections/{id}/listings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .collections(toValue(params2))
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdCollectionsIdListings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .collections(toValue(params2))
          .listings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdListingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings', toValue(params), keyArgs] as const
}

export function getEcosystemsEcosystemIdListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdListingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdListingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .listings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdListingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['listings']>[0]>,
) {
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/listings/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcosystemsEcosystemIdListingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['listings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdListingsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .listings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdListingsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['listings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdListingsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .listings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products', toValue(params)] as const
}

export function getEcosystemsEcosystemIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdProductsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdProductsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
) {
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/products/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcosystemsEcosystemIdProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEcosystemsEcosystemIdProductsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .products(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdProductsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEcosystemsEcosystemIdProductsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .products(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/products/{id}/listings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEcosystemsEcosystemIdProductsIdListingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ecosystems(toValue(params))
        .products(toValue(params2))
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcosystemsEcosystemIdProductsIdListings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ecosystems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecosystems>['products']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEcosystemsEcosystemIdProductsIdListingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ecosystems(toValue(params))
          .products(toValue(params2))
          .listings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
