import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiLocationBrowseLocationTypeLocationNameQueryKey(
  params: Parameters<typeof client.api.Location.Browse>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Browse>>[0],
) {
  return ['api', '/api/Location/Browse/{locationType}/{locationName}', params, params2] as const
}

export function getApiLocationBrowseLocationTypeLocationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Browse>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Browse>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationBrowseLocationTypeLocationNameQueryKey>
  >({
    queryKey: getApiLocationBrowseLocationTypeLocationNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Browse(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationBrowseLocationTypeLocationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Browse>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Browse>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationBrowseLocationTypeLocationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationBrowseLocationTypeLocationNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationBrowseLocationTypeLocationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Browse>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Browse>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationBrowseLocationTypeLocationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationBrowseLocationTypeLocationNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencySearchQueryKey(
  options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Location/Constituency/Search', keyArgs] as const
}

export function getApiLocationConstituencySearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencySearchQueryKey>
  >({
    queryKey: getApiLocationConstituencySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencySearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencySearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}', params] as const
}

export function getApiLocationConstituencyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdElectionResultLatestQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}/ElectionResult/Latest', params] as const
}

export function getApiLocationConstituencyIdElectionResultLatestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdElectionResultLatestQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdElectionResultLatestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(
        params,
      ).ElectionResult.Latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdElectionResultLatest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdElectionResultLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdElectionResultLatest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdElectionResultLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdElectionResultElectionIdQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0],
) {
  return [
    'api',
    '/api/Location/Constituency/{id}/ElectionResult/{electionId}',
    params,
    params2,
  ] as const
}

export function getApiLocationConstituencyIdElectionResultElectionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdElectionResultElectionIdQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdElectionResultElectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params)
        .ElectionResult(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdElectionResultElectionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.Location.Constituency>['ElectionResult']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultElectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdElectionResultElectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdElectionResultElectionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  params2: Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.Location.Constituency>['ElectionResult']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultElectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdElectionResultElectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdElectionResultsQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}/ElectionResults', params] as const
}

export function getApiLocationConstituencyIdElectionResultsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdElectionResultsQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdElectionResultsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params).ElectionResults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdElectionResults<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdElectionResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdElectionResults<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdElectionResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdElectionResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdGeometryQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}/Geometry', params] as const
}

export function getApiLocationConstituencyIdGeometryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdGeometryQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdGeometryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params).Geometry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdGeometry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdGeometryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdGeometryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdGeometry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdGeometryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdGeometryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdRepresentationsQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}/Representations', params] as const
}

export function getApiLocationConstituencyIdRepresentationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdRepresentationsQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdRepresentationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params).Representations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdRepresentations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdRepresentationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdRepresentationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdRepresentations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Representations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdRepresentationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdRepresentationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdSynopsisQueryKey(
  params: Parameters<typeof client.api.Location.Constituency>[0],
) {
  return ['api', '/api/Location/Constituency/{id}/Synopsis', params] as const
}

export function getApiLocationConstituencyIdSynopsisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLocationConstituencyIdSynopsisQueryKey>
  >({
    queryKey: getApiLocationConstituencyIdSynopsisQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Location.Constituency(params).Synopsis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLocationConstituencyIdSynopsis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdSynopsisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLocationConstituencyIdSynopsisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLocationConstituencyIdSynopsis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Location.Constituency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLocationConstituencyIdSynopsisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLocationConstituencyIdSynopsisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLordsInterestsRegisterQueryKey(
  options?: Parameters<typeof client.api.LordsInterests.Register.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/LordsInterests/Register', keyArgs] as const
}

export function getApiLordsInterestsRegisterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.LordsInterests.Register.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLordsInterestsRegisterQueryKey>
  >({
    queryKey: getApiLordsInterestsRegisterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.LordsInterests.Register.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLordsInterestsRegister<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLordsInterestsRegisterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Register.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLordsInterestsRegisterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLordsInterestsRegister<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLordsInterestsRegisterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Register.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLordsInterestsRegisterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLordsInterestsStaffQueryKey(
  options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/LordsInterests/Staff', keyArgs] as const
}

export function getApiLordsInterestsStaffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>['error'], null>,
>(options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLordsInterestsStaffQueryKey>
  >({
    queryKey: getApiLordsInterestsStaffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.LordsInterests.Staff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLordsInterestsStaff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLordsInterestsStaffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLordsInterestsStaffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLordsInterestsStaff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLordsInterestsStaffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLordsInterestsStaffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersHistoryQueryKey(
  options?: Parameters<typeof client.api.Members.History.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/History', keyArgs] as const
}

export function getApiMembersHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.History.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.History.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Members.History.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Members.History.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersHistoryQueryKey>
  >({
    queryKey: getApiMembersHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Members.History.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.History.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.History.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Members.History.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.History.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.History.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.History.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Members.History.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.History.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersSearchQueryKey(
  options?: Parameters<typeof client.api.Members.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/Search', keyArgs] as const
}

export function getApiMembersSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.Search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Members.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Members.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersSearchQueryKey>
  >({
    queryKey: getApiMembersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Members.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.Search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Members.Search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.Search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.Members.Search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersSearchHistoricalQueryKey(
  options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/SearchHistorical', keyArgs] as const
}

export function getApiMembersSearchHistoricalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersSearchHistoricalQueryKey>
  >({
    queryKey: getApiMembersSearchHistoricalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Members.SearchHistorical.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersSearchHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersSearchHistoricalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersSearchHistoricalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersSearchHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersSearchHistoricalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersSearchHistoricalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}', params, keyArgs] as const
}

export function getApiMembersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdQueryKey>
  >({
    queryKey: getApiMembersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdBiographyQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Biography', params] as const
}

export function getApiMembersIdBiographyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Biography']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdBiographyQueryKey>
  >({
    queryKey: getApiMembersIdBiographyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Biography.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdBiography<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdBiographyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Biography']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdBiographyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdBiography<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdBiographyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Biography']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdBiographyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdContactQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Contact', params] as const
}

export function getApiMembersIdContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Contact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdContactQueryKey>
  >({
    queryKey: getApiMembersIdContactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Contact']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdContactQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdContributionSummaryQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/ContributionSummary', params, keyArgs] as const
}

export function getApiMembersIdContributionSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdContributionSummaryQueryKey>
  >({
    queryKey: getApiMembersIdContributionSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .ContributionSummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdContributionSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdContributionSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdContributionSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdContributionSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdContributionSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdContributionSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdEdmsQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Edms', params, keyArgs] as const
}

export function getApiMembersIdEdmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdEdmsQueryKey>
  >({
    queryKey: getApiMembersIdEdmsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Edms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdEdms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdEdmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersIdEdmsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersIdEdms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdEdmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersIdEdmsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdExperienceQueryKey(
  params: Parameters<typeof client.api.Members>[0],
) {
  return ['api', '/api/Members/{id}/Experience', params] as const
}

export function getApiMembersIdExperienceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Experience']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdExperienceQueryKey>
  >({
    queryKey: getApiMembersIdExperienceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Experience.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdExperience<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdExperienceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Experience']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdExperienceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdExperience<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdExperienceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Experience']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdExperienceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdFocusQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Focus', params] as const
}

export function getApiMembersIdFocusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdFocusQueryKey>
  >({
    queryKey: getApiMembersIdFocusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Focus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdFocus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdFocusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersIdFocusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersIdFocus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdFocusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersIdFocusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdLatestElectionResultQueryKey(
  params: Parameters<typeof client.api.Members>[0],
) {
  return ['api', '/api/Members/{id}/LatestElectionResult', params] as const
}

export function getApiMembersIdLatestElectionResultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdLatestElectionResultQueryKey>
  >({
    queryKey: getApiMembersIdLatestElectionResultQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .LatestElectionResult.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdLatestElectionResult<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdLatestElectionResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdLatestElectionResultQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdLatestElectionResult<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdLatestElectionResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdLatestElectionResultQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdPortraitQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Portrait', params, keyArgs] as const
}

export function getApiMembersIdPortraitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdPortraitQueryKey>
  >({
    queryKey: getApiMembersIdPortraitQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Portrait.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdPortrait<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdPortraitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdPortraitQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdPortrait<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdPortraitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdPortraitQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdPortraitUrlQueryKey(
  params: Parameters<typeof client.api.Members>[0],
) {
  return ['api', '/api/Members/{id}/PortraitUrl', params] as const
}

export function getApiMembersIdPortraitUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdPortraitUrlQueryKey>
  >({
    queryKey: getApiMembersIdPortraitUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .PortraitUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdPortraitUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdPortraitUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdPortraitUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdPortraitUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdPortraitUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdPortraitUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdRegisteredInterestsQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/RegisteredInterests', params, keyArgs] as const
}

export function getApiMembersIdRegisteredInterestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdRegisteredInterestsQueryKey>
  >({
    queryKey: getApiMembersIdRegisteredInterestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .RegisteredInterests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdRegisteredInterests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdRegisteredInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdRegisteredInterestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdRegisteredInterests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdRegisteredInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdRegisteredInterestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdStaffQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Staff', params] as const
}

export function getApiMembersIdStaffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdStaffQueryKey>
  >({
    queryKey: getApiMembersIdStaffQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdStaffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembersIdStaffQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdStaffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembersIdStaffQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdSynopsisQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Synopsis', params] as const
}

export function getApiMembersIdSynopsisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Synopsis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdSynopsisQueryKey>
  >({
    queryKey: getApiMembersIdSynopsisQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Synopsis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdSynopsis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdSynopsisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Synopsis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdSynopsisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdSynopsis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdSynopsisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Synopsis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdSynopsisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdThumbnailQueryKey(params: Parameters<typeof client.api.Members>[0]) {
  return ['api', '/api/Members/{id}/Thumbnail', params] as const
}

export function getApiMembersIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['Thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdThumbnailQueryKey>
  >({
    queryKey: getApiMembersIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdThumbnailUrlQueryKey(
  params: Parameters<typeof client.api.Members>[0],
) {
  return ['api', '/api/Members/{id}/ThumbnailUrl', params] as const
}

export function getApiMembersIdThumbnailUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdThumbnailUrlQueryKey>
  >({
    queryKey: getApiMembersIdThumbnailUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .ThumbnailUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdThumbnailUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdThumbnailUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdThumbnailUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdThumbnailUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdThumbnailUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdThumbnailUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMembersIdVotingQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Voting', params, keyArgs] as const
}

export function getApiMembersIdVotingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdVotingQueryKey>
  >({
    queryKey: getApiMembersIdVotingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .Voting.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdVoting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdVotingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiMembersIdVotingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembersIdVoting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdVotingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiMembersIdVotingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembersIdWrittenQuestionsQueryKey(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/WrittenQuestions', params, keyArgs] as const
}

export function getApiMembersIdWrittenQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembersIdWrittenQuestionsQueryKey>
  >({
    queryKey: getApiMembersIdWrittenQuestionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Members(params)
        .WrittenQuestions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembersIdWrittenQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdWrittenQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMembersIdWrittenQuestionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMembersIdWrittenQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembersIdWrittenQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMembersIdWrittenQuestionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPartiesGetActiveHouseQueryKey(
  params: Parameters<typeof client.api.Parties.GetActive>[0],
) {
  return ['api', '/api/Parties/GetActive/{house}', params] as const
}

export function getApiPartiesGetActiveHouseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.GetActive>[0],
  options?: Parameters<ReturnType<typeof client.api.Parties.GetActive>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartiesGetActiveHouseQueryKey>
  >({
    queryKey: getApiPartiesGetActiveHouseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Parties.GetActive(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPartiesGetActiveHouse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.GetActive>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesGetActiveHouseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.GetActive>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPartiesGetActiveHouseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPartiesGetActiveHouse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.GetActive>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesGetActiveHouseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.GetActive>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPartiesGetActiveHouseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPartiesLordsByTypeForDateQueryKey(
  params: Parameters<typeof client.api.Parties.LordsByType>[0],
) {
  return ['api', '/api/Parties/LordsByType/{forDate}', params] as const
}

export function getApiPartiesLordsByTypeForDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.LordsByType>[0],
  options?: Parameters<ReturnType<typeof client.api.Parties.LordsByType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartiesLordsByTypeForDateQueryKey>
  >({
    queryKey: getApiPartiesLordsByTypeForDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Parties.LordsByType(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPartiesLordsByTypeForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.LordsByType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesLordsByTypeForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.LordsByType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPartiesLordsByTypeForDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPartiesLordsByTypeForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.LordsByType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesLordsByTypeForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.LordsByType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPartiesLordsByTypeForDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPartiesStateOfThePartiesHouseForDateQueryKey(
  params: Parameters<typeof client.api.Parties.StateOfTheParties>[0],
  params2: Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0],
) {
  return ['api', '/api/Parties/StateOfTheParties/{house}/{forDate}', params, params2] as const
}

export function getApiPartiesStateOfThePartiesHouseForDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.StateOfTheParties>[0],
  params2: Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPartiesStateOfThePartiesHouseForDateQueryKey>
  >({
    queryKey: getApiPartiesStateOfThePartiesHouseForDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Parties.StateOfTheParties(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPartiesStateOfThePartiesHouseForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.StateOfTheParties>[0],
  params2: Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesStateOfThePartiesHouseForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPartiesStateOfThePartiesHouseForDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPartiesStateOfThePartiesHouseForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Parties.StateOfTheParties>[0],
  params2: Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPartiesStateOfThePartiesHouseForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPartiesStateOfThePartiesHouseForDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPostsDepartmentsTypeQueryKey(
  params: Parameters<typeof client.api.Posts.Departments>[0],
) {
  return ['api', '/api/Posts/Departments/{type}', params] as const
}

export function getApiPostsDepartmentsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Departments>[0],
  options?: Parameters<ReturnType<typeof client.api.Posts.Departments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsDepartmentsTypeQueryKey>
  >({
    queryKey: getApiPostsDepartmentsTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.Departments(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPostsDepartmentsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Departments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsDepartmentsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.Departments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPostsDepartmentsTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPostsDepartmentsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.Departments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsDepartmentsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.Departments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPostsDepartmentsTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPostsGovernmentPostsQueryKey(
  options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/GovernmentPosts', keyArgs] as const
}

export function getApiPostsGovernmentPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsGovernmentPostsQueryKey>
  >({
    queryKey: getApiPostsGovernmentPostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.GovernmentPosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPostsGovernmentPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsGovernmentPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPostsGovernmentPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPostsGovernmentPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsGovernmentPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPostsGovernmentPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPostsOppositionPostsQueryKey(
  options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/OppositionPosts', keyArgs] as const
}

export function getApiPostsOppositionPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsOppositionPostsQueryKey>
  >({
    queryKey: getApiPostsOppositionPostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.OppositionPosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPostsOppositionPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsOppositionPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPostsOppositionPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPostsOppositionPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsOppositionPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPostsOppositionPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPostsSpeakerAndDeputiesForDateQueryKey(
  params: Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0],
) {
  return ['api', '/api/Posts/SpeakerAndDeputies/{forDate}', params] as const
}

export function getApiPostsSpeakerAndDeputiesForDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0],
  options?: Parameters<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsSpeakerAndDeputiesForDateQueryKey>
  >({
    queryKey: getApiPostsSpeakerAndDeputiesForDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.SpeakerAndDeputies(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPostsSpeakerAndDeputiesForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsSpeakerAndDeputiesForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPostsSpeakerAndDeputiesForDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPostsSpeakerAndDeputiesForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsSpeakerAndDeputiesForDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPostsSpeakerAndDeputiesForDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPostsSpokespersonsQueryKey(
  options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Spokespersons', keyArgs] as const
}

export function getApiPostsSpokespersonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPostsSpokespersonsQueryKey>
  >({
    queryKey: getApiPostsSpokespersonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Posts.Spokespersons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPostsSpokespersons<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsSpokespersonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPostsSpokespersonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPostsSpokespersons<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPostsSpokespersonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPostsSpokespersonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReferenceAnsweringBodiesQueryKey(
  options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Reference/AnsweringBodies', keyArgs] as const
}

export function getApiReferenceAnsweringBodiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReferenceAnsweringBodiesQueryKey>
  >({
    queryKey: getApiReferenceAnsweringBodiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Reference.AnsweringBodies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReferenceAnsweringBodies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceAnsweringBodiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReferenceAnsweringBodiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReferenceAnsweringBodies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceAnsweringBodiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReferenceAnsweringBodiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiReferenceDepartmentsQueryKey(
  options?: Parameters<typeof client.api.Reference.Departments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Reference/Departments', keyArgs] as const
}

export function getApiReferenceDepartmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Reference.Departments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Reference.Departments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReferenceDepartmentsQueryKey>
  >({
    queryKey: getApiReferenceDepartmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Reference.Departments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReferenceDepartments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Reference.Departments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.Departments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReferenceDepartmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReferenceDepartments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Reference.Departments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.Departments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReferenceDepartmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReferenceDepartmentsIdLogoQueryKey(
  params: Parameters<typeof client.api.Reference.Departments>[0],
) {
  return ['api', '/api/Reference/Departments/{id}/Logo', params] as const
}

export function getApiReferenceDepartmentsIdLogoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Reference.Departments>[0],
  options?: Parameters<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReferenceDepartmentsIdLogoQueryKey>
  >({
    queryKey: getApiReferenceDepartmentsIdLogoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Reference.Departments(params).Logo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReferenceDepartmentsIdLogo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Reference.Departments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceDepartmentsIdLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReferenceDepartmentsIdLogoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReferenceDepartmentsIdLogo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Reference.Departments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferenceDepartmentsIdLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReferenceDepartmentsIdLogoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiReferencePolicyInterestsQueryKey() {
  return ['api', '/api/Reference/PolicyInterests'] as const
}

export function getApiReferencePolicyInterestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Reference.PolicyInterests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReferencePolicyInterestsQueryKey>
  >({
    queryKey: getApiReferencePolicyInterestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Reference.PolicyInterests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReferencePolicyInterests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferencePolicyInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.PolicyInterests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReferencePolicyInterestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReferencePolicyInterests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReferencePolicyInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.PolicyInterests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReferencePolicyInterestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
