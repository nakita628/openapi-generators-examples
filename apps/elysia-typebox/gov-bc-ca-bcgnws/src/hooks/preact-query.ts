import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFeatureCategoriesKey() {
  return ['featureCategories'] as const
}

export function getFeatureClassesKey() {
  return ['featureClasses'] as const
}

export function getFeatureTypesKey() {
  return ['featureTypes'] as const
}

export function getFeaturesKey() {
  return ['features'] as const
}

export function getNameAuthoritiesKey() {
  return ['nameAuthorities'] as const
}

export function getNamesKey() {
  return ['names'] as const
}

export function getFeatureCategoriesQueryKey(
  options: Parameters<typeof client.featureCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['featureCategories', '/featureCategories', keyArgs] as const
}

export function getFeatureCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.featureCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureCategories.get>>['error'], null>,
>(options: Parameters<typeof client.featureCategories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.featureCategories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureCategoriesQueryKey>
  >({
    queryKey: getFeatureCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.featureCategories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeatureCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.featureCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureCategories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFeatureCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeatureCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.featureCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureCategories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFeatureCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeatureClassesQueryKey(
  options: Parameters<typeof client.featureClasses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['featureClasses', '/featureClasses', keyArgs] as const
}

export function getFeatureClassesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureClasses.get>>['error'], null>,
>(options: Parameters<typeof client.featureClasses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureClassesQueryKey>
  >({
    queryKey: getFeatureClassesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.featureClasses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeatureClasses<
  TData = Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureClasses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFeatureClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeatureClasses<
  TData = Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureClasses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFeatureClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeatureTypesQueryKey(options: Parameters<typeof client.featureTypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['featureTypes', '/featureTypes', keyArgs] as const
}

export function getFeatureTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureTypes.get>>['error'], null>,
>(options: Parameters<typeof client.featureTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureTypesQueryKey>
  >({
    queryKey: getFeatureTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.featureTypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeatureTypes<
  TData = Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureTypes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFeatureTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeatureTypes<
  TData = Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureTypes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeatureTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFeatureTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeaturesFeatureIdQueryKey(params: Parameters<typeof client.features>[0]) {
  return ['features', '/features/{featureId}', params] as const
}

export function getFeaturesFeatureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: Parameters<ReturnType<typeof client.features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeaturesFeatureIdQueryKey>
  >({
    queryKey: getFeaturesFeatureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeaturesFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesFeatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeaturesFeatureIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeaturesFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesFeatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeaturesFeatureIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNameAuthoritiesQueryKey(
  options: Parameters<typeof client.nameAuthorities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nameAuthorities', '/nameAuthorities', keyArgs] as const
}

export function getNameAuthoritiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nameAuthorities.get>>['error'], null>,
>(options: Parameters<typeof client.nameAuthorities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNameAuthoritiesQueryKey>
  >({
    queryKey: getNameAuthoritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nameAuthorities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNameAuthorities<
  TData = Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nameAuthorities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNameAuthoritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nameAuthorities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNameAuthoritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNameAuthorities<
  TData = Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nameAuthorities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNameAuthoritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nameAuthorities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNameAuthoritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesChangesQueryKey(options: Parameters<typeof client.names.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/changes', keyArgs] as const
}

export function getNamesChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.changes.get>>['error'], null>,
>(options: Parameters<typeof client.names.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesChangesQueryKey>
  >({
    queryKey: getNamesChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesChanges<
  TData = Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesChanges<
  TData = Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesDecisionsRecentQueryKey(
  options: Parameters<typeof client.names.decisions.recent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/decisions/recent', keyArgs] as const
}

export function getNamesDecisionsRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.recent.get>>['error'], null>,
>(options: Parameters<typeof client.names.decisions.recent.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.decisions.recent.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesDecisionsRecentQueryKey>
  >({
    queryKey: getNamesDecisionsRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.decisions.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesDecisionsRecent<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.recent.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesDecisionsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.recent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesDecisionsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesDecisionsRecent<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.recent.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesDecisionsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.recent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesDecisionsRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesDecisionsYearQueryKey(
  options: Parameters<typeof client.names.decisions.year.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/decisions/year', keyArgs] as const
}

export function getNamesDecisionsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.year.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.year.get>>['error'], null>,
>(options: Parameters<typeof client.names.decisions.year.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.decisions.year.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesDecisionsYearQueryKey>
  >({
    queryKey: getNamesDecisionsYearQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.decisions.year.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesDecisionsYear<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.year.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.year.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.decisions.year.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesDecisionsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.year.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesDecisionsYearQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesDecisionsYear<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.year.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.year.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.decisions.year.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesDecisionsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.year.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesDecisionsYearQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesInsideQueryKey(options: Parameters<typeof client.names.inside.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/inside', keyArgs] as const
}

export function getNamesInsideQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.inside.get>>['error'], null>,
>(options: Parameters<typeof client.names.inside.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesInsideQueryKey>
  >({
    queryKey: getNamesInsideQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.inside.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesInside<
  TData = Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.inside.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesInsideQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.inside.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesInsideQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesInside<
  TData = Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.inside.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesInsideQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.inside.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesInsideQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesNearQueryKey(options: Parameters<typeof client.names.near.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/near', keyArgs] as const
}

export function getNamesNearQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.near.get>>['error'], null>,
>(options: Parameters<typeof client.names.near.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesNearQueryKey>
  >({
    queryKey: getNamesNearQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.near.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesNear<
  TData = Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.near.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesNearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.near.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesNearQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesNear<
  TData = Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.near.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesNearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.near.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesNearQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesNotOfficialSearchQueryKey(
  options: Parameters<typeof client.names.notOfficial.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/notOfficial/search', keyArgs] as const
}

export function getNamesNotOfficialSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.notOfficial.search.get>>['error'], null>,
>(options: Parameters<typeof client.names.notOfficial.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamesNotOfficialSearchQueryKey>
  >({
    queryKey: getNamesNotOfficialSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.notOfficial.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesNotOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.notOfficial.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesNotOfficialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.notOfficial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesNotOfficialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesNotOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.notOfficial.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesNotOfficialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.notOfficial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesNotOfficialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesOfficialSearchQueryKey(
  options: Parameters<typeof client.names.official.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/official/search', keyArgs] as const
}

export function getNamesOfficialSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.official.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.official.search.get>>['error'], null>,
>(options: Parameters<typeof client.names.official.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.official.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesOfficialSearchQueryKey>
  >({
    queryKey: getNamesOfficialSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.official.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.official.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.official.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.official.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesOfficialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.official.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesOfficialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.official.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.official.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.official.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesOfficialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.official.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesOfficialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesSearchQueryKey(options: Parameters<typeof client.names.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/search', keyArgs] as const
}

export function getNamesSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.search.get>>['error'], null>,
>(options: Parameters<typeof client.names.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesSearchQueryKey>
  >({
    queryKey: getNamesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
