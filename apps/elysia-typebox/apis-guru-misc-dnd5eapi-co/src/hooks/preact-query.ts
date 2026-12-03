import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueryKey>
  >({
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAbilityScoresIndexQueryKey(
  params: Parameters<(typeof client.api)['ability-scores']>[0],
) {
  return ['api', '/api/ability-scores/{index}', params] as const
}

export function getApiAbilityScoresIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ability-scores']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['ability-scores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAbilityScoresIndexQueryKey>
  >({
    queryKey: getApiAbilityScoresIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['ability-scores'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAbilityScoresIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ability-scores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAbilityScoresIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ability-scores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAbilityScoresIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAbilityScoresIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['ability-scores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAbilityScoresIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ability-scores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAbilityScoresIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiAlignmentsIndexQueryKey(params: Parameters<typeof client.api.alignments>[0]) {
  return ['api', '/api/alignments/{index}', params] as const
}

export function getApiAlignmentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.alignments>[0],
  options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlignmentsIndexQueryKey>
  >({
    queryKey: getApiAlignmentsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .alignments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlignmentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.alignments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlignmentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlignmentsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlignmentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.alignments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlignmentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlignmentsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiBackgroundsIndexQueryKey(
  params: Parameters<typeof client.api.backgrounds>[0],
) {
  return ['api', '/api/backgrounds/{index}', params] as const
}

export function getApiBackgroundsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.backgrounds>[0],
  options?: Parameters<ReturnType<typeof client.api.backgrounds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBackgroundsIndexQueryKey>
  >({
    queryKey: getApiBackgroundsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .backgrounds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiBackgroundsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.backgrounds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBackgroundsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.backgrounds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiBackgroundsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiBackgroundsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.backgrounds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBackgroundsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.backgrounds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiBackgroundsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexQueryKey(params: Parameters<typeof client.api.classes>[0]) {
  return ['api', '/api/classes/{index}', params] as const
}

export function getApiClassesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexQueryKey>
  >({
    queryKey: getApiClassesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiClassesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiClassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiClassesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiClassesIndexFeaturesQueryKey(
  params: Parameters<typeof client.api.classes>[0],
) {
  return ['api', '/api/classes/{index}/features', params] as const
}

export function getApiClassesIndexFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['features']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexFeaturesQueryKey>
  >({
    queryKey: getApiClassesIndexFeaturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsQueryKey(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/classes/{index}/levels', params, keyArgs] as const
}

export function getApiClassesIndexLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexLevelsQueryKey>
  >({
    queryKey: getApiClassesIndexLevelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsClassLevelQueryKey(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
) {
  return ['api', '/api/classes/{index}/levels/{class_level}', params, params2] as const
}

export function getApiClassesIndexLevelsClassLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexLevelsClassLevelQueryKey>
  >({
    queryKey: getApiClassesIndexLevelsClassLevelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .levels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexLevelsClassLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsClassLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexLevelsClassLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexLevelsClassLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsClassLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexLevelsClassLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsClassLevelFeaturesQueryKey(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
) {
  return ['api', '/api/classes/{index}/levels/{class_level}/features', params, params2] as const
}

export function getApiClassesIndexLevelsClassLevelFeaturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexLevelsClassLevelFeaturesQueryKey>
  >({
    queryKey: getApiClassesIndexLevelsClassLevelFeaturesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .levels(params2)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexLevelsClassLevelFeatures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsClassLevelFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexLevelsClassLevelFeaturesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexLevelsClassLevelFeatures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsClassLevelFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexLevelsClassLevelFeaturesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsSpellLevelSpellsQueryKey(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
) {
  return ['api', '/api/classes/{index}/levels/{spell_level}/spells', params, params2] as const
}

export function getApiClassesIndexLevelsSpellLevelSpellsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexLevelsSpellLevelSpellsQueryKey>
  >({
    queryKey: getApiClassesIndexLevelsSpellLevelSpellsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .levels(params2)
        .spells.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexLevelsSpellLevelSpells<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsSpellLevelSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexLevelsSpellLevelSpellsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexLevelsSpellLevelSpells<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  params2: Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexLevelsSpellLevelSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexLevelsSpellLevelSpellsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexMultiClassingQueryKey(
  params: Parameters<typeof client.api.classes>[0],
) {
  return ['api', '/api/classes/{index}/multi-classing', params] as const
}

export function getApiClassesIndexMultiClassingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['multi-classing']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexMultiClassingQueryKey>
  >({
    queryKey: getApiClassesIndexMultiClassingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        ['multi-classing'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexMultiClassing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexMultiClassingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['multi-classing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexMultiClassingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexMultiClassing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexMultiClassingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['multi-classing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexMultiClassingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexProficienciesQueryKey(
  params: Parameters<typeof client.api.classes>[0],
) {
  return ['api', '/api/classes/{index}/proficiencies', params] as const
}

export function getApiClassesIndexProficienciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['proficiencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexProficienciesQueryKey>
  >({
    queryKey: getApiClassesIndexProficienciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexSpellcastingQueryKey(
  params: Parameters<typeof client.api.classes>[0],
) {
  return ['api', '/api/classes/{index}/spellcasting', params] as const
}

export function getApiClassesIndexSpellcastingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['spellcasting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexSpellcastingQueryKey>
  >({
    queryKey: getApiClassesIndexSpellcastingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .spellcasting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexSpellcasting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSpellcastingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spellcasting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexSpellcastingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexSpellcasting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSpellcastingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spellcasting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexSpellcastingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexSpellsQueryKey(params: Parameters<typeof client.api.classes>[0]) {
  return ['api', '/api/classes/{index}/spells', params] as const
}

export function getApiClassesIndexSpellsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['spells']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexSpellsQueryKey>
  >({
    queryKey: getApiClassesIndexSpellsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .spells.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexSpells<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spells']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexSpellsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexSpells<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spells']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexSpellsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiClassesIndexSubclassesQueryKey(
  params: Parameters<typeof client.api.classes>[0],
) {
  return ['api', '/api/classes/{index}/subclasses', params] as const
}

export function getApiClassesIndexSubclassesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: Parameters<ReturnType<typeof client.api.classes>['subclasses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClassesIndexSubclassesQueryKey>
  >({
    queryKey: getApiClassesIndexSubclassesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .classes(params)
        .subclasses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiClassesIndexSubclasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSubclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['subclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiClassesIndexSubclassesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiClassesIndexSubclasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClassesIndexSubclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['subclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiClassesIndexSubclassesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiConditionsIndexQueryKey(params: Parameters<typeof client.api.conditions>[0]) {
  return ['api', '/api/conditions/{index}', params] as const
}

export function getApiConditionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.conditions>[0],
  options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConditionsIndexQueryKey>
  >({
    queryKey: getApiConditionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .conditions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiConditionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.conditions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConditionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConditionsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConditionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.conditions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConditionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConditionsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDamageTypesIndexQueryKey(
  params: Parameters<(typeof client.api)['damage-types']>[0],
) {
  return ['api', '/api/damage-types/{index}', params] as const
}

export function getApiDamageTypesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['damage-types']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['damage-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDamageTypesIndexQueryKey>
  >({
    queryKey: getApiDamageTypesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['damage-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDamageTypesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['damage-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDamageTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['damage-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDamageTypesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDamageTypesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['damage-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDamageTypesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['damage-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDamageTypesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiEquipmentCategoriesIndexQueryKey(
  params: Parameters<(typeof client.api)['equipment-categories']>[0],
) {
  return ['api', '/api/equipment-categories/{index}', params] as const
}

export function getApiEquipmentCategoriesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['equipment-categories']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['equipment-categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEquipmentCategoriesIndexQueryKey>
  >({
    queryKey: getApiEquipmentCategoriesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['equipment-categories'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEquipmentCategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['equipment-categories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEquipmentCategoriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['equipment-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEquipmentCategoriesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEquipmentCategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['equipment-categories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEquipmentCategoriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['equipment-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEquipmentCategoriesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiEquipmentIndexQueryKey(params: Parameters<typeof client.api.equipment>[0]) {
  return ['api', '/api/equipment/{index}', params] as const
}

export function getApiEquipmentIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.equipment>[0],
  options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEquipmentIndexQueryKey>
  >({
    queryKey: getApiEquipmentIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .equipment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEquipmentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.equipment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEquipmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEquipmentIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEquipmentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.equipment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEquipmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEquipmentIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFeatsIndexQueryKey(params: Parameters<typeof client.api.feats>[0]) {
  return ['api', '/api/feats/{index}', params] as const
}

export function getApiFeatsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.feats>[0],
  options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeatsIndexQueryKey>
  >({
    queryKey: getApiFeatsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .feats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFeatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.feats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFeatsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFeatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.feats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFeatsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiFeaturesIndexQueryKey(params: Parameters<typeof client.api.features>[0]) {
  return ['api', '/api/features/{index}', params] as const
}

export function getApiFeaturesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.features>[0],
  options?: Parameters<ReturnType<typeof client.api.features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeaturesIndexQueryKey>
  >({
    queryKey: getApiFeaturesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiFeaturesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiFeaturesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLanguagesIndexQueryKey(params: Parameters<typeof client.api.languages>[0]) {
  return ['api', '/api/languages/{index}', params] as const
}

export function getApiLanguagesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.languages>[0],
  options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLanguagesIndexQueryKey>
  >({
    queryKey: getApiLanguagesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .languages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLanguagesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.languages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLanguagesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLanguagesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLanguagesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.languages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLanguagesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLanguagesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMagicItemsIndexQueryKey(
  params: Parameters<(typeof client.api)['magic-items']>[0],
) {
  return ['api', '/api/magic-items/{index}', params] as const
}

export function getApiMagicItemsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-items']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMagicItemsIndexQueryKey>
  >({
    queryKey: getApiMagicItemsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['magic-items'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMagicItemsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMagicItemsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMagicItemsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMagicItemsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMagicItemsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMagicItemsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMagicSchoolsIndexQueryKey(
  params: Parameters<(typeof client.api)['magic-schools']>[0],
) {
  return ['api', '/api/magic-schools/{index}', params] as const
}

export function getApiMagicSchoolsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-schools']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['magic-schools']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMagicSchoolsIndexQueryKey>
  >({
    queryKey: getApiMagicSchoolsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['magic-schools'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMagicSchoolsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-schools']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMagicSchoolsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-schools']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiMagicSchoolsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiMagicSchoolsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['magic-schools']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMagicSchoolsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-schools']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiMagicSchoolsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiMonstersQueryKey(options?: Parameters<typeof client.api.monsters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monsters', keyArgs] as const
}

export function getApiMonstersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monsters.get>>['error'], null>,
>(options?: Parameters<typeof client.api.monsters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonstersQueryKey>
  >({
    queryKey: getApiMonstersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.monsters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMonsters<
  TData = Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monsters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMonstersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monsters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMonstersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMonsters<
  TData = Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monsters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMonstersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monsters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMonstersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMonstersIndexQueryKey(params: Parameters<typeof client.api.monsters>[0]) {
  return ['api', '/api/monsters/{index}', params] as const
}

export function getApiMonstersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monsters>[0],
  options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMonstersIndexQueryKey>
  >({
    queryKey: getApiMonstersIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .monsters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMonstersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monsters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMonstersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMonstersIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMonstersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.monsters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMonstersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMonstersIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProficienciesIndexQueryKey(
  params: Parameters<typeof client.api.proficiencies>[0],
) {
  return ['api', '/api/proficiencies/{index}', params] as const
}

export function getApiProficienciesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.proficiencies>[0],
  options?: Parameters<ReturnType<typeof client.api.proficiencies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProficienciesIndexQueryKey>
  >({
    queryKey: getApiProficienciesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .proficiencies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiProficienciesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.proficiencies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProficienciesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.proficiencies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiProficienciesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProficienciesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.proficiencies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProficienciesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.proficiencies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiProficienciesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRacesIndexQueryKey(params: Parameters<typeof client.api.races>[0]) {
  return ['api', '/api/races/{index}', params] as const
}

export function getApiRacesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: Parameters<ReturnType<typeof client.api.races>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRacesIndexQueryKey>
  >({
    queryKey: getApiRacesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .races(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRacesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRacesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRacesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRacesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRacesIndexProficienciesQueryKey(
  params: Parameters<typeof client.api.races>[0],
) {
  return ['api', '/api/races/{index}/proficiencies', params] as const
}

export function getApiRacesIndexProficienciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: Parameters<ReturnType<typeof client.api.races>['proficiencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRacesIndexProficienciesQueryKey>
  >({
    queryKey: getApiRacesIndexProficienciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .races(params)
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRacesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiRacesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRacesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiRacesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRacesIndexSubracesQueryKey(params: Parameters<typeof client.api.races>[0]) {
  return ['api', '/api/races/{index}/subraces', params] as const
}

export function getApiRacesIndexSubracesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: Parameters<ReturnType<typeof client.api.races>['subraces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRacesIndexSubracesQueryKey>
  >({
    queryKey: getApiRacesIndexSubracesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .races(params)
        .subraces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRacesIndexSubraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexSubracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['subraces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiRacesIndexSubracesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRacesIndexSubraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexSubracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['subraces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiRacesIndexSubracesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRacesIndexTraitsQueryKey(params: Parameters<typeof client.api.races>[0]) {
  return ['api', '/api/races/{index}/traits', params] as const
}

export function getApiRacesIndexTraitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: Parameters<ReturnType<typeof client.api.races>['traits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRacesIndexTraitsQueryKey>
  >({
    queryKey: getApiRacesIndexTraitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .races(params)
        .traits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRacesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexTraitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['traits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiRacesIndexTraitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRacesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.races>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRacesIndexTraitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['traits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiRacesIndexTraitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRuleSectionsIndexQueryKey(
  params: Parameters<(typeof client.api)['rule-sections']>[0],
) {
  return ['api', '/api/rule-sections/{index}', params] as const
}

export function getApiRuleSectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['rule-sections']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['rule-sections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRuleSectionsIndexQueryKey>
  >({
    queryKey: getApiRuleSectionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['rule-sections'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRuleSectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['rule-sections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleSectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['rule-sections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiRuleSectionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiRuleSectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['rule-sections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRuleSectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['rule-sections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiRuleSectionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRulesIndexQueryKey(params: Parameters<typeof client.api.rules>[0]) {
  return ['api', '/api/rules/{index}', params] as const
}

export function getApiRulesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rules>[0],
  options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRulesIndexQueryKey>
  >({
    queryKey: getApiRulesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRulesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRulesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRulesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRulesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSkillsIndexQueryKey(params: Parameters<typeof client.api.skills>[0]) {
  return ['api', '/api/skills/{index}', params] as const
}

export function getApiSkillsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.skills>[0],
  options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSkillsIndexQueryKey>
  >({
    queryKey: getApiSkillsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .skills(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSkillsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.skills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSkillsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSkillsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSkillsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.skills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSkillsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSkillsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSpellsQueryKey(options?: Parameters<typeof client.api.spells.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/spells', keyArgs] as const
}

export function getApiSpellsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spells.get>>['error'], null>,
>(options?: Parameters<typeof client.api.spells.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpellsQueryKey>
  >({
    queryKey: getApiSpellsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.spells.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpells<
  TData = Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSpellsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSpells<
  TData = Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpellsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSpellsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSpellsIndexQueryKey(params: Parameters<typeof client.api.spells>[0]) {
  return ['api', '/api/spells/{index}', params] as const
}

export function getApiSpellsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spells>[0],
  options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSpellsIndexQueryKey>
  >({
    queryKey: getApiSpellsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .spells(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSpellsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spells>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpellsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSpellsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSpellsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.spells>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSpellsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSpellsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSubclassesIndexQueryKey(params: Parameters<typeof client.api.subclasses>[0]) {
  return ['api', '/api/subclasses/{index}', params] as const
}

export function getApiSubclassesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubclassesIndexQueryKey>
  >({
    queryKey: getApiSubclassesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subclasses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubclassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSubclassesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSubclassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSubclassesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSubclassesIndexFeaturesQueryKey(
  params: Parameters<typeof client.api.subclasses>[0],
) {
  return ['api', '/api/subclasses/{index}/features', params] as const
}

export function getApiSubclassesIndexFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: Parameters<ReturnType<typeof client.api.subclasses>['features']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubclassesIndexFeaturesQueryKey>
  >({
    queryKey: getApiSubclassesIndexFeaturesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subclasses(params)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubclassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubclassesIndexFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubclassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubclassesIndexFeaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsQueryKey(
  params: Parameters<typeof client.api.subclasses>[0],
) {
  return ['api', '/api/subclasses/{index}/levels', params] as const
}

export function getApiSubclassesIndexLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: Parameters<ReturnType<typeof client.api.subclasses>['levels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubclassesIndexLevelsQueryKey>
  >({
    queryKey: getApiSubclassesIndexLevelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subclasses(params)
        .levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubclassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubclassesIndexLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubclassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubclassesIndexLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsSubclassLevelQueryKey(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
) {
  return ['api', '/api/subclasses/{index}/levels/{subclass_level}', params, params2] as const
}

export function getApiSubclassesIndexLevelsSubclassLevelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelQueryKey>
  >({
    queryKey: getApiSubclassesIndexLevelsSubclassLevelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subclasses(params)
        .levels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubclassesIndexLevelsSubclassLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubclassesIndexLevelsSubclassLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubclassesIndexLevelsSubclassLevel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubclassesIndexLevelsSubclassLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
) {
  return [
    'api',
    '/api/subclasses/{index}/levels/{subclass_level}/features',
    params,
    params2,
  ] as const
}

export function getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey>
  >({
    queryKey: getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subclasses(params)
        .levels(params2)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubclassesIndexLevelsSubclassLevelFeatures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubclassesIndexLevelsSubclassLevelFeatures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subclasses>[0],
  params2: Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubracesIndexQueryKey(params: Parameters<typeof client.api.subraces>[0]) {
  return ['api', '/api/subraces/{index}', params] as const
}

export function getApiSubracesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubracesIndexQueryKey>
  >({
    queryKey: getApiSubracesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subraces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubracesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSubracesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSubracesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSubracesIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSubracesIndexProficienciesQueryKey(
  params: Parameters<typeof client.api.subraces>[0],
) {
  return ['api', '/api/subraces/{index}/proficiencies', params] as const
}

export function getApiSubracesIndexProficienciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: Parameters<ReturnType<typeof client.api.subraces>['proficiencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubracesIndexProficienciesQueryKey>
  >({
    queryKey: getApiSubracesIndexProficienciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subraces(params)
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubracesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubracesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubracesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexProficienciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['proficiencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubracesIndexProficienciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSubracesIndexTraitsQueryKey(
  params: Parameters<typeof client.api.subraces>[0],
) {
  return ['api', '/api/subraces/{index}/traits', params] as const
}

export function getApiSubracesIndexTraitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: Parameters<ReturnType<typeof client.api.subraces>['traits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSubracesIndexTraitsQueryKey>
  >({
    queryKey: getApiSubracesIndexTraitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .subraces(params)
        .traits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSubracesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexTraitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['traits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSubracesIndexTraitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSubracesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.subraces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSubracesIndexTraitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['traits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSubracesIndexTraitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTraitsIndexQueryKey(params: Parameters<typeof client.api.traits>[0]) {
  return ['api', '/api/traits/{index}', params] as const
}

export function getApiTraitsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.traits>[0],
  options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTraitsIndexQueryKey>
  >({
    queryKey: getApiTraitsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .traits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTraitsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.traits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTraitsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTraitsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTraitsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.traits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTraitsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTraitsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiWeaponPropertiesIndexQueryKey(
  params: Parameters<(typeof client.api)['weapon-properties']>[0],
) {
  return ['api', '/api/weapon-properties/{index}', params] as const
}

export function getApiWeaponPropertiesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['weapon-properties']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['weapon-properties']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWeaponPropertiesIndexQueryKey>
  >({
    queryKey: getApiWeaponPropertiesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['weapon-properties'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWeaponPropertiesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['weapon-properties']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWeaponPropertiesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['weapon-properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWeaponPropertiesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWeaponPropertiesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['weapon-properties']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWeaponPropertiesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['weapon-properties']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWeaponPropertiesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiEndpointQueryKey(params: Parameters<typeof client.api>[0]) {
  return ['api', '/api/{endpoint}', params] as const
}

export function getApiEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api>[0],
  options?: Parameters<ReturnType<typeof client.api>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEndpointQueryKey>
  >({
    queryKey: getApiEndpointQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEndpointQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEndpointQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
