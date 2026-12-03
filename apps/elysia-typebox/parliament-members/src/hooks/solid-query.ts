import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createApiLocationBrowseLocationTypeLocationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Location.Browse>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Location.Browse>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationBrowseLocationTypeLocationNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationBrowseLocationTypeLocationNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationConstituencySearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencySearchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationConstituencyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdElectionResultLatest<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.Location.Constituency
                >['ElectionResult']['Latest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationConstituencyIdElectionResultLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdElectionResultLatestQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdElectionResultElectionId<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.Location.Constituency>['ElectionResult']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdElectionResultElectionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdElectionResults<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdElectionResultsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdGeometry<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationConstituencyIdGeometryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdGeometryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdRepresentations<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdRepresentationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiLocationConstituencyIdSynopsis<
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
  params: () => Parameters<typeof client.api.Location.Constituency>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLocationConstituencyIdSynopsisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLocationConstituencyIdSynopsisQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiLordsInterestsRegister<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLordsInterestsRegisterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Register.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLordsInterestsRegisterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiLordsInterestsStaff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLordsInterestsStaffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLordsInterestsStaffQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.History.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.History.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.History.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.History.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Members.Search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersSearchHistorical<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersSearchHistoricalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersSearchHistoricalQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersIdBiography<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdBiographyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Biography']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdBiographyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdContact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdContactQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Contact']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdContactQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdContributionSummary<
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
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdContributionSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdContributionSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdEdms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdEdmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersIdEdmsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersIdExperience<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdExperienceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Experience']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdExperienceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdFocus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdFocusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersIdFocusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersIdLatestElectionResult<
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
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdLatestElectionResultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdLatestElectionResultQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdPortrait<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdPortraitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdPortraitQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdPortraitUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdPortraitUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdPortraitUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdRegisteredInterests<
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
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdRegisteredInterestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdRegisteredInterestsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdStaff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdStaffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembersIdStaffQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiMembersIdSynopsis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdSynopsisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Synopsis']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdSynopsisQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdThumbnailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Thumbnail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdThumbnailQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdThumbnailUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdThumbnailUrlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdThumbnailUrlQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdVoting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdVotingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiMembersIdVotingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMembersIdWrittenQuestions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Members>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembersIdWrittenQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMembersIdWrittenQuestionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPartiesGetActiveHouse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Parties.GetActive>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartiesGetActiveHouseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.GetActive>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPartiesGetActiveHouseQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPartiesLordsByTypeForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Parties.LordsByType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartiesLordsByTypeForDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Parties.LordsByType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPartiesLordsByTypeForDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPartiesStateOfThePartiesHouseForDate<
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
  params: () => Parameters<typeof client.api.Parties.StateOfTheParties>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPartiesStateOfThePartiesHouseForDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPartiesStateOfThePartiesHouseForDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiPostsDepartmentsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.Departments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsDepartmentsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.Departments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPostsDepartmentsTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPostsGovernmentPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsGovernmentPostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPostsGovernmentPostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPostsOppositionPosts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsOppositionPostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPostsOppositionPostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPostsSpeakerAndDeputiesForDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsSpeakerAndDeputiesForDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPostsSpeakerAndDeputiesForDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPostsSpokespersons<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPostsSpokespersonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPostsSpokespersonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiReferenceAnsweringBodies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReferenceAnsweringBodiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReferenceAnsweringBodiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiReferenceDepartments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Reference.Departments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReferenceDepartmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.Departments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReferenceDepartmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiReferenceDepartmentsIdLogo<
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
  params: () => Parameters<typeof client.api.Reference.Departments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReferenceDepartmentsIdLogoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiReferenceDepartmentsIdLogoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiReferencePolicyInterests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiReferencePolicyInterestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.PolicyInterests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReferencePolicyInterestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
