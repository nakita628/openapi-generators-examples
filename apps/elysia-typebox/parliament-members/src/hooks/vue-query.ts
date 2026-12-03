import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiLocationBrowseLocationTypeLocationNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Browse>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Location.Browse>>[0]>,
) {
  return [
    'api',
    '/api/Location/Browse/{locationType}/{locationName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiLocationBrowseLocationTypeLocationNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Browse>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Location.Browse>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLocationBrowseLocationTypeLocationNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Browse(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Browse>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Location.Browse>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Location.Browse>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationBrowseLocationTypeLocationNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiLocationBrowseLocationTypeLocationNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Browse(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiLocationConstituencySearchQueryOptions(
  options?: Parameters<typeof client.api.Location.Constituency.Search.get>[0],
) {
  return {
    queryKey: getApiLocationConstituencySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Location.Constituency.Search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencySearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiLocationConstituencySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency.Search.get({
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

export function getApiLocationConstituencyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}', toValue(params)] as const
}

export function getApiLocationConstituencyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Location.Constituency>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(toValue(params)).get({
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

export function getApiLocationConstituencyIdElectionResultLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}/ElectionResult/Latest', toValue(params)] as const
}

export function getApiLocationConstituencyIdElectionResultLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['ElectionResult']['Latest']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdElectionResultLatestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(
        toValue(params),
      ).ElectionResult.Latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiLocationConstituencyIdElectionResultLatestQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdElectionResultLatestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(
          toValue(params),
        ).ElectionResult.Latest.get({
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

export function getApiLocationConstituencyIdElectionResultElectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0]
  >,
) {
  return [
    'api',
    '/api/Location/Constituency/{id}/ElectionResult/{electionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiLocationConstituencyIdElectionResultElectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiLocationConstituencyIdElectionResultElectionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(toValue(params))
        .ElectionResult(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.Location.Constituency>['ElectionResult']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApiLocationConstituencyIdElectionResultElectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiLocationConstituencyIdElectionResultElectionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(toValue(params))
          .ElectionResult(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdElectionResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}/ElectionResults', toValue(params)] as const
}

export function getApiLocationConstituencyIdElectionResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdElectionResultsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(
        toValue(params),
      ).ElectionResults.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.Location.Constituency>['ElectionResults']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencyIdElectionResultsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdElectionResultsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(
          toValue(params),
        ).ElectionResults.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdGeometryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}/Geometry', toValue(params)] as const
}

export function getApiLocationConstituencyIdGeometryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdGeometryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(toValue(params)).Geometry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Geometry']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencyIdGeometryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdGeometryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(
          toValue(params),
        ).Geometry.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdRepresentationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}/Representations', toValue(params)] as const
}

export function getApiLocationConstituencyIdRepresentationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdRepresentationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(
        toValue(params),
      ).Representations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.Location.Constituency>['Representations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencyIdRepresentationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdRepresentationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(
          toValue(params),
        ).Representations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLocationConstituencyIdSynopsisQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
) {
  return ['api', '/api/Location/Constituency/{id}/Synopsis', toValue(params)] as const
}

export function getApiLocationConstituencyIdSynopsisQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLocationConstituencyIdSynopsisQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Location.Constituency(toValue(params)).Synopsis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Location.Constituency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Location.Constituency>['Synopsis']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLocationConstituencyIdSynopsisQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiLocationConstituencyIdSynopsisQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Location.Constituency(
          toValue(params),
        ).Synopsis.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiLordsInterestsRegisterQueryOptions(
  options?: Parameters<typeof client.api.LordsInterests.Register.get>[0],
) {
  return {
    queryKey: getApiLordsInterestsRegisterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.LordsInterests.Register.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Register.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLordsInterestsRegisterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Register.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLordsInterestsRegisterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.LordsInterests.Register.get({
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

export function getApiLordsInterestsStaffQueryKey(
  options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/LordsInterests/Staff', keyArgs] as const
}

export function getApiLordsInterestsStaffQueryOptions(
  options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0],
) {
  return {
    queryKey: getApiLordsInterestsStaffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.LordsInterests.Staff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.LordsInterests.Staff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLordsInterestsStaffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.LordsInterests.Staff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLordsInterestsStaffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.LordsInterests.Staff.get({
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

export function getApiMembersHistoryQueryKey(
  options?: Parameters<typeof client.api.Members.History.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/History', keyArgs] as const
}

export function getApiMembersHistoryQueryOptions(
  options?: Parameters<typeof client.api.Members.History.get>[0],
) {
  return {
    queryKey: getApiMembersHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Members.History.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.History.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Members.History.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.History.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMembersHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Members.History.get({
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

export function getApiMembersSearchQueryKey(
  options?: Parameters<typeof client.api.Members.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/Search', keyArgs] as const
}

export function getApiMembersSearchQueryOptions(
  options?: Parameters<typeof client.api.Members.Search.get>[0],
) {
  return {
    queryKey: getApiMembersSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Members.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Members.Search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMembersSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Members.Search.get({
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

export function getApiMembersSearchHistoricalQueryKey(
  options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/SearchHistorical', keyArgs] as const
}

export function getApiMembersSearchHistoricalQueryOptions(
  options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0],
) {
  return {
    queryKey: getApiMembersSearchHistoricalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Members.SearchHistorical.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Members.SearchHistorical.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersSearchHistoricalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Members.SearchHistorical.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMembersSearchHistoricalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Members.SearchHistorical.get({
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

export function getApiMembersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}', toValue(params), keyArgs] as const
}

export function getApiMembersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdBiographyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Biography', toValue(params)] as const
}

export function getApiMembersIdBiographyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Biography']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdBiographyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Biography.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Biography']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdBiographyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdBiographyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Biography.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdContactQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Contact', toValue(params)] as const
}

export function getApiMembersIdContactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Contact']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdContactQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Contact.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Contact']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdContactQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdContactQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Contact.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdContributionSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/ContributionSummary', toValue(params), keyArgs] as const
}

export function getApiMembersIdContributionSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdContributionSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .ContributionSummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['ContributionSummary']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdContributionSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdContributionSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .ContributionSummary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdEdmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Edms', toValue(params), keyArgs] as const
}

export function getApiMembersIdEdmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdEdmsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Edms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Edms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdEdmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Edms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdEdmsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Edms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdExperienceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Experience', toValue(params)] as const
}

export function getApiMembersIdExperienceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Experience']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdExperienceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Experience.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Experience']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdExperienceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdExperienceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Experience.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdFocusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Focus', toValue(params)] as const
}

export function getApiMembersIdFocusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdFocusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Focus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Focus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdFocusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Focus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdFocusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Focus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdLatestElectionResultQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/LatestElectionResult', toValue(params)] as const
}

export function getApiMembersIdLatestElectionResultQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdLatestElectionResultQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .LatestElectionResult.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['LatestElectionResult']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdLatestElectionResultQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdLatestElectionResultQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .LatestElectionResult.get({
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

export function getApiMembersIdPortraitQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Portrait', toValue(params), keyArgs] as const
}

export function getApiMembersIdPortraitQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Portrait']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdPortraitQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Portrait.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Portrait']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdPortraitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdPortraitQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Portrait.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdPortraitUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/PortraitUrl', toValue(params)] as const
}

export function getApiMembersIdPortraitUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdPortraitUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .PortraitUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['PortraitUrl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdPortraitUrlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdPortraitUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .PortraitUrl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdRegisteredInterestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/RegisteredInterests', toValue(params), keyArgs] as const
}

export function getApiMembersIdRegisteredInterestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdRegisteredInterestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .RegisteredInterests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.Members>['RegisteredInterests']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdRegisteredInterestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdRegisteredInterestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .RegisteredInterests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdStaffQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Staff', toValue(params)] as const
}

export function getApiMembersIdStaffQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdStaffQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Staff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Staff']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdStaffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Members>['Staff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdStaffQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Staff.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdSynopsisQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Synopsis', toValue(params)] as const
}

export function getApiMembersIdSynopsisQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Synopsis']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdSynopsisQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Synopsis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Synopsis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdSynopsisQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdSynopsisQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Synopsis.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdThumbnailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/Thumbnail', toValue(params)] as const
}

export function getApiMembersIdThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['Thumbnail']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdThumbnailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Thumbnail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdThumbnailQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdThumbnailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdThumbnailUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
) {
  return ['api', '/api/Members/{id}/ThumbnailUrl', toValue(params)] as const
}

export function getApiMembersIdThumbnailUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdThumbnailUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .ThumbnailUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['ThumbnailUrl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdThumbnailUrlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdThumbnailUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .ThumbnailUrl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdVotingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/Voting', toValue(params), keyArgs] as const
}

export function getApiMembersIdVotingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdVotingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .Voting.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['Voting']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdVotingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.Members>['Voting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdVotingQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .Voting.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMembersIdWrittenQuestionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Members/{id}/WrittenQuestions', toValue(params), keyArgs] as const
}

export function getApiMembersIdWrittenQuestionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMembersIdWrittenQuestionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Members(toValue(params))
        .WrittenQuestions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Members>['WrittenQuestions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMembersIdWrittenQuestionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMembersIdWrittenQuestionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Members(toValue(params))
          .WrittenQuestions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPartiesGetActiveHouseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.GetActive>[0]>,
) {
  return ['api', '/api/Parties/GetActive/{house}', toValue(params)] as const
}

export function getApiPartiesGetActiveHouseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.GetActive>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Parties.GetActive>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPartiesGetActiveHouseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Parties.GetActive(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.GetActive>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.GetActive>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPartiesGetActiveHouseQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPartiesGetActiveHouseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Parties.GetActive(toValue(params)).get({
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

export function getApiPartiesLordsByTypeForDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.LordsByType>[0]>,
) {
  return ['api', '/api/Parties/LordsByType/{forDate}', toValue(params)] as const
}

export function getApiPartiesLordsByTypeForDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.LordsByType>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Parties.LordsByType>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPartiesLordsByTypeForDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Parties.LordsByType(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.LordsByType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Parties.LordsByType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPartiesLordsByTypeForDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPartiesLordsByTypeForDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Parties.LordsByType(toValue(params)).get({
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

export function getApiPartiesStateOfThePartiesHouseForDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.StateOfTheParties>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0]>,
) {
  return [
    'api',
    '/api/Parties/StateOfTheParties/{house}/{forDate}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiPartiesStateOfThePartiesHouseForDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.StateOfTheParties>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiPartiesStateOfThePartiesHouseForDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Parties.StateOfTheParties(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Parties.StateOfTheParties>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Parties.StateOfTheParties>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Parties.StateOfTheParties>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPartiesStateOfThePartiesHouseForDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPartiesStateOfThePartiesHouseForDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Parties.StateOfTheParties(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPostsDepartmentsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Departments>[0]>,
) {
  return ['api', '/api/Posts/Departments/{type}', toValue(params)] as const
}

export function getApiPostsDepartmentsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Departments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Posts.Departments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsDepartmentsTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.Departments(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.Departments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.Departments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsDepartmentsTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPostsDepartmentsTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.Departments(toValue(params)).get({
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

export function getApiPostsGovernmentPostsQueryKey(
  options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/GovernmentPosts', keyArgs] as const
}

export function getApiPostsGovernmentPostsQueryOptions(
  options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0],
) {
  return {
    queryKey: getApiPostsGovernmentPostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.GovernmentPosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.GovernmentPosts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsGovernmentPostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.GovernmentPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPostsGovernmentPostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.GovernmentPosts.get({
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

export function getApiPostsOppositionPostsQueryKey(
  options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/OppositionPosts', keyArgs] as const
}

export function getApiPostsOppositionPostsQueryOptions(
  options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0],
) {
  return {
    queryKey: getApiPostsOppositionPostsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.OppositionPosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.OppositionPosts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsOppositionPostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.OppositionPosts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPostsOppositionPostsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.OppositionPosts.get({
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

export function getApiPostsSpeakerAndDeputiesForDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0]>,
) {
  return ['api', '/api/Posts/SpeakerAndDeputies/{forDate}', toValue(params)] as const
}

export function getApiPostsSpeakerAndDeputiesForDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPostsSpeakerAndDeputiesForDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.SpeakerAndDeputies(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Posts.SpeakerAndDeputies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Posts.SpeakerAndDeputies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsSpeakerAndDeputiesForDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPostsSpeakerAndDeputiesForDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.SpeakerAndDeputies(toValue(params)).get({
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

export function getApiPostsSpokespersonsQueryKey(
  options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Posts/Spokespersons', keyArgs] as const
}

export function getApiPostsSpokespersonsQueryOptions(
  options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0],
) {
  return {
    queryKey: getApiPostsSpokespersonsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Posts.Spokespersons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Posts.Spokespersons.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPostsSpokespersonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Posts.Spokespersons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPostsSpokespersonsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Posts.Spokespersons.get({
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

export function getApiReferenceAnsweringBodiesQueryKey(
  options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Reference/AnsweringBodies', keyArgs] as const
}

export function getApiReferenceAnsweringBodiesQueryOptions(
  options?: Parameters<typeof client.api.Reference.AnsweringBodies.get>[0],
) {
  return {
    queryKey: getApiReferenceAnsweringBodiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Reference.AnsweringBodies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.AnsweringBodies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReferenceAnsweringBodiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiReferenceAnsweringBodiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Reference.AnsweringBodies.get({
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

export function getApiReferenceDepartmentsQueryKey(
  options?: Parameters<typeof client.api.Reference.Departments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Reference/Departments', keyArgs] as const
}

export function getApiReferenceDepartmentsQueryOptions(
  options?: Parameters<typeof client.api.Reference.Departments.get>[0],
) {
  return {
    queryKey: getApiReferenceDepartmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Reference.Departments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.Departments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReferenceDepartmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Reference.Departments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiReferenceDepartmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Reference.Departments.get({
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

export function getApiReferenceDepartmentsIdLogoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Reference.Departments>[0]>,
) {
  return ['api', '/api/Reference/Departments/{id}/Logo', toValue(params)] as const
}

export function getApiReferenceDepartmentsIdLogoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Reference.Departments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiReferenceDepartmentsIdLogoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Reference.Departments(toValue(params)).Logo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.Reference.Departments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Reference.Departments>['Logo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReferenceDepartmentsIdLogoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiReferenceDepartmentsIdLogoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Reference.Departments(toValue(params)).Logo.get({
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

export function getApiReferencePolicyInterestsQueryKey() {
  return ['api', '/api/Reference/PolicyInterests'] as const
}

export function getApiReferencePolicyInterestsQueryOptions(
  options?: Parameters<typeof client.api.Reference.PolicyInterests.get>[0],
) {
  return {
    queryKey: getApiReferencePolicyInterestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Reference.PolicyInterests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.Reference.PolicyInterests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReferencePolicyInterestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiReferencePolicyInterestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Reference.PolicyInterests.get({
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
