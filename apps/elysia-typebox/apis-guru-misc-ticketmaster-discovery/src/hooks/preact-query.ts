import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDiscoveryKey() {
  return ['discovery'] as const
}

export function getDiscoveryV2AttractionsQueryKey(
  options?: Parameters<typeof client.discovery.v2.attractions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/attractions', keyArgs] as const
}

export function getDiscoveryV2AttractionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>['error'], null>,
>(options?: Parameters<typeof client.discovery.v2.attractions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2AttractionsQueryKey>
  >({
    queryKey: getDiscoveryV2AttractionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.attractions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2Attractions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2AttractionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.attractions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryV2AttractionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2Attractions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.attractions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2AttractionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.attractions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryV2AttractionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoveryV2AttractionsIdQueryKey(
  params: Parameters<typeof client.discovery.v2.attractions>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/attractions/{id}', params, keyArgs] as const
}

export function getDiscoveryV2AttractionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.attractions>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2AttractionsIdQueryKey>
  >({
    queryKey: getDiscoveryV2AttractionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2
        .attractions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2AttractionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.attractions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2AttractionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2AttractionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2AttractionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.attractions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.attractions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2AttractionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.attractions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2AttractionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsQueryKey(
  options?: Parameters<typeof client.discovery.v2.classifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications', keyArgs] as const
}

export function getDiscoveryV2ClassificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.discovery.v2.classifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2ClassificationsQueryKey>
  >({
    queryKey: getDiscoveryV2ClassificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.classifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2Classifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryV2ClassificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2Classifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryV2ClassificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsGenresIdQueryKey(
  params: Parameters<typeof client.discovery.v2.classifications.genres>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications/genres/{id}', params, keyArgs] as const
}

export function getDiscoveryV2ClassificationsGenresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.genres>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2ClassificationsGenresIdQueryKey>
  >({
    queryKey: getDiscoveryV2ClassificationsGenresIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.classifications
        .genres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2ClassificationsGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.genres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsGenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2ClassificationsGenresIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2ClassificationsGenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.genres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsGenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2ClassificationsGenresIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsSegmentsIdQueryKey(
  params: Parameters<typeof client.discovery.v2.classifications.segments>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications/segments/{id}', params, keyArgs] as const
}

export function getDiscoveryV2ClassificationsSegmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.segments>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2ClassificationsSegmentsIdQueryKey>
  >({
    queryKey: getDiscoveryV2ClassificationsSegmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.classifications
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2ClassificationsSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsSegmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2ClassificationsSegmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2ClassificationsSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsSegmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2ClassificationsSegmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsSubgenresIdQueryKey(
  params: Parameters<typeof client.discovery.v2.classifications.subgenres>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications/subgenres/{id}', params, keyArgs] as const
}

export function getDiscoveryV2ClassificationsSubgenresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.subgenres>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2ClassificationsSubgenresIdQueryKey>
  >({
    queryKey: getDiscoveryV2ClassificationsSubgenresIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.classifications
        .subgenres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2ClassificationsSubgenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.subgenres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsSubgenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2ClassificationsSubgenresIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2ClassificationsSubgenresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications.subgenres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsSubgenresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications.subgenres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2ClassificationsSubgenresIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2ClassificationsIdQueryKey(
  params: Parameters<typeof client.discovery.v2.classifications>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/classifications/{id}', params, keyArgs] as const
}

export function getDiscoveryV2ClassificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2ClassificationsIdQueryKey>
  >({
    queryKey: getDiscoveryV2ClassificationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2
        .classifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2ClassificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2ClassificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2ClassificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.classifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.classifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2ClassificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.classifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2ClassificationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2EventsQueryKey(
  options?: Parameters<typeof client.discovery.v2.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events', keyArgs] as const
}

export function getDiscoveryV2EventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.events.get>>['error'], null>,
>(options?: Parameters<typeof client.discovery.v2.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.v2.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2EventsQueryKey>
  >({
    queryKey: getDiscoveryV2EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2Events<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryV2EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2Events<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryV2EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoveryV2EventsIdQueryKey(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events/{id}', params, keyArgs] as const
}

export function getDiscoveryV2EventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2EventsIdQueryKey>
  >({
    queryKey: getDiscoveryV2EventsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2EventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2EventsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2EventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2EventsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2EventsIdImagesQueryKey(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/events/{id}/images', params, keyArgs] as const
}

export function getDiscoveryV2EventsIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2EventsIdImagesQueryKey>
  >({
    queryKey: getDiscoveryV2EventsIdImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2
        .events(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2EventsIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2EventsIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2EventsIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.events>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2EventsIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.events>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2EventsIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoveryV2SuggestQueryKey(
  options?: Parameters<typeof client.discovery.v2.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/suggest', keyArgs] as const
}

export function getDiscoveryV2SuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>['error'], null>,
>(options?: Parameters<typeof client.discovery.v2.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2SuggestQueryKey>
  >({
    queryKey: getDiscoveryV2SuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.suggest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2Suggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2SuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryV2SuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2Suggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2SuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryV2SuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoveryV2VenuesQueryKey(
  options?: Parameters<typeof client.discovery.v2.venues.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/venues', keyArgs] as const
}

export function getDiscoveryV2VenuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.venues.get>>['error'], null>,
>(options?: Parameters<typeof client.discovery.v2.venues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discovery.v2.venues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2VenuesQueryKey>
  >({
    queryKey: getDiscoveryV2VenuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2.venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2Venues<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2VenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDiscoveryV2VenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2Venues<
  TData = Extract<
    Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discovery.v2.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.discovery.v2.venues.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2VenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.discovery.v2.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDiscoveryV2VenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDiscoveryV2VenuesIdQueryKey(
  params: Parameters<typeof client.discovery.v2.venues>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discovery', '/discovery/v2/venues/{id}', params, keyArgs] as const
}

export function getDiscoveryV2VenuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.venues>[0],
  options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoveryV2VenuesIdQueryKey>
  >({
    queryKey: getDiscoveryV2VenuesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discovery.v2
        .venues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoveryV2VenuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.venues>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2VenuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoveryV2VenuesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoveryV2VenuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.discovery.v2.venues>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.discovery.v2.venues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoveryV2VenuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.discovery.v2.venues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoveryV2VenuesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
