import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createFeatureCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.featureCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureCategories.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.featureCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureCategories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFeatureCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFeatureClasses<
  TData = Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureClasses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureClassesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureClasses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFeatureClassesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFeatureTypes<
  TData = Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureTypes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFeatureTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFeaturesFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.features>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeaturesFeatureIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeaturesFeatureIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createNameAuthorities<
  TData = Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nameAuthorities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNameAuthoritiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nameAuthorities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNameAuthoritiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesChanges<
  TData = Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.changes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamesChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.changes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesChangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesDecisionsRecent<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.recent.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNamesDecisionsRecentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.recent.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesDecisionsRecentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesDecisionsYear<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.decisions.year.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.decisions.year.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.year.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNamesDecisionsYearQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.year.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesDecisionsYearQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesInside<
  TData = Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.inside.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamesInsideQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.inside.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesInsideQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesNear<
  TData = Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.near.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamesNearQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.near.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesNearQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesNotOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.notOfficial.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNamesNotOfficialSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.notOfficial.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesNotOfficialSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesOfficialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.official.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.official.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.official.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNamesOfficialSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.official.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesOfficialSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNamesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
