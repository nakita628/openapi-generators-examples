import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getFeatureCategoriesQueryOptions(
  options: Parameters<typeof client.featureCategories.get>[0],
) {
  return {
    queryKey: getFeatureCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.featureCategories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.featureCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.featureCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeatureCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.featureCategories.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeatureClassesQueryKey(
  options: Parameters<typeof client.featureClasses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['featureClasses', '/featureClasses', keyArgs] as const
}

export function getFeatureClassesQueryOptions(
  options: Parameters<typeof client.featureClasses.get>[0],
) {
  return {
    queryKey: getFeatureClassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.featureClasses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureClasses<
  TData = Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureClasses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.featureClasses.get>>, { error: null }>['data'],
          ReturnType<typeof getFeatureClassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeatureClassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.featureClasses.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeatureTypesQueryKey(options: Parameters<typeof client.featureTypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['featureTypes', '/featureTypes', keyArgs] as const
}

export function getFeatureTypesQueryOptions(
  options: Parameters<typeof client.featureTypes.get>[0],
) {
  return {
    queryKey: getFeatureTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.featureTypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureTypes<
  TData = Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.featureTypes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.featureTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getFeatureTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.featureTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeatureTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.featureTypes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeaturesFeatureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
) {
  return ['features', '/features/{featureId}', toValue(params)] as const
}

export function getFeaturesFeatureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: Parameters<ReturnType<typeof client.features>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeaturesFeatureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .features(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeaturesFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.features>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeaturesFeatureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeaturesFeatureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .features(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNameAuthoritiesQueryKey(
  options: Parameters<typeof client.nameAuthorities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nameAuthorities', '/nameAuthorities', keyArgs] as const
}

export function getNameAuthoritiesQueryOptions(
  options: Parameters<typeof client.nameAuthorities.get>[0],
) {
  return {
    queryKey: getNameAuthoritiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nameAuthorities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNameAuthorities<
  TData = Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nameAuthorities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nameAuthorities.get>>, { error: null }>['data'],
          ReturnType<typeof getNameAuthoritiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nameAuthorities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNameAuthoritiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nameAuthorities.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesChangesQueryKey(options: Parameters<typeof client.names.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/changes', keyArgs] as const
}

export function getNamesChangesQueryOptions(
  options: Parameters<typeof client.names.changes.get>[0],
) {
  return {
    queryKey: getNamesChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesChanges<
  TData = Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.changes.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.changes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesDecisionsRecentQueryKey(
  options: Parameters<typeof client.names.decisions.recent.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/decisions/recent', keyArgs] as const
}

export function getNamesDecisionsRecentQueryOptions(
  options: Parameters<typeof client.names.decisions.recent.get>[0],
) {
  return {
    queryKey: getNamesDecisionsRecentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.decisions.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.recent.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesDecisionsRecentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.recent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesDecisionsRecentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.decisions.recent.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesDecisionsYearQueryKey(
  options: Parameters<typeof client.names.decisions.year.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/decisions/year', keyArgs] as const
}

export function getNamesDecisionsYearQueryOptions(
  options: Parameters<typeof client.names.decisions.year.get>[0],
) {
  return {
    queryKey: getNamesDecisionsYearQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.decisions.year.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.year.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.decisions.year.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesDecisionsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.decisions.year.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesDecisionsYearQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.decisions.year.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesInsideQueryKey(options: Parameters<typeof client.names.inside.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/inside', keyArgs] as const
}

export function getNamesInsideQueryOptions(options: Parameters<typeof client.names.inside.get>[0]) {
  return {
    queryKey: getNamesInsideQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.inside.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesInside<
  TData = Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.inside.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.inside.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesInsideQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.inside.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesInsideQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.inside.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesNearQueryKey(options: Parameters<typeof client.names.near.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/near', keyArgs] as const
}

export function getNamesNearQueryOptions(options: Parameters<typeof client.names.near.get>[0]) {
  return {
    queryKey: getNamesNearQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.near.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesNear<
  TData = Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.near.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.near.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesNearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.near.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesNearQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.near.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesNotOfficialSearchQueryKey(
  options: Parameters<typeof client.names.notOfficial.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/notOfficial/search', keyArgs] as const
}

export function getNamesNotOfficialSearchQueryOptions(
  options: Parameters<typeof client.names.notOfficial.search.get>[0],
) {
  return {
    queryKey: getNamesNotOfficialSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.notOfficial.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.notOfficial.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesNotOfficialSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.notOfficial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesNotOfficialSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.notOfficial.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesOfficialSearchQueryKey(
  options: Parameters<typeof client.names.official.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/official/search', keyArgs] as const
}

export function getNamesOfficialSearchQueryOptions(
  options: Parameters<typeof client.names.official.search.get>[0],
) {
  return {
    queryKey: getNamesOfficialSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.official.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.official.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.official.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesOfficialSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.official.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesOfficialSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.official.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNamesSearchQueryKey(options: Parameters<typeof client.names.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/search', keyArgs] as const
}

export function getNamesSearchQueryOptions(options: Parameters<typeof client.names.search.get>[0]) {
  return {
    queryKey: getNamesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.search.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
