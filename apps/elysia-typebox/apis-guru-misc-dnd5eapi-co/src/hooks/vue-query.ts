import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions(options?: Parameters<typeof client.api.get>[0]) {
  return {
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.get({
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

export function getApiAbilityScoresIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ability-scores']>[0]>,
) {
  return ['api', '/api/ability-scores/{index}', toValue(params)] as const
}

export function getApiAbilityScoresIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ability-scores']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['ability-scores']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAbilityScoresIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['ability-scores'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['ability-scores']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAbilityScoresIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiAbilityScoresIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['ability-scores'](toValue(params)).get({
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

export function getApiAlignmentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.alignments>[0]>,
) {
  return ['api', '/api/alignments/{index}', toValue(params)] as const
}

export function getApiAlignmentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.alignments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAlignmentsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .alignments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.alignments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAlignmentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAlignmentsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .alignments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiBackgroundsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.backgrounds>[0]>,
) {
  return ['api', '/api/backgrounds/{index}', toValue(params)] as const
}

export function getApiBackgroundsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.backgrounds>[0]>,
  options?: Parameters<ReturnType<typeof client.api.backgrounds>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBackgroundsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .backgrounds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.backgrounds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBackgroundsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiBackgroundsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .backgrounds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}', toValue(params)] as const
}

export function getApiClassesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/features', toValue(params)] as const
}

export function getApiClassesIndexFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['features']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexFeaturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexFeaturesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexFeaturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/classes/{index}/levels', toValue(params), keyArgs] as const
}

export function getApiClassesIndexLevelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexLevelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexLevelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexLevelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .levels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsClassLevelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
) {
  return [
    'api',
    '/api/classes/{index}/levels/{class_level}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiClassesIndexLevelsClassLevelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexLevelsClassLevelQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .levels(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexLevelsClassLevelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexLevelsClassLevelQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .levels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsClassLevelFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
) {
  return [
    'api',
    '/api/classes/{index}/levels/{class_level}/features',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiClassesIndexLevelsClassLevelFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexLevelsClassLevelFeaturesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .levels(toValue(params2))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexLevelsClassLevelFeaturesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexLevelsClassLevelFeaturesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .levels(toValue(params2))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexLevelsSpellLevelSpellsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
) {
  return [
    'api',
    '/api/classes/{index}/levels/{spell_level}/spells',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiClassesIndexLevelsSpellLevelSpellsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexLevelsSpellLevelSpellsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .levels(toValue(params2))
        .spells.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.classes>['levels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexLevelsSpellLevelSpellsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexLevelsSpellLevelSpellsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .levels(toValue(params2))
          .spells.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexMultiClassingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/multi-classing', toValue(params)] as const
}

export function getApiClassesIndexMultiClassingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['multi-classing']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexMultiClassingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        ['multi-classing'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexMultiClassingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexMultiClassingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          ['multi-classing'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexProficienciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/proficiencies', toValue(params)] as const
}

export function getApiClassesIndexProficienciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['proficiencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexProficienciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexProficienciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexProficienciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .proficiencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexSpellcastingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/spellcasting', toValue(params)] as const
}

export function getApiClassesIndexSpellcastingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['spellcasting']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexSpellcastingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .spellcasting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexSpellcastingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexSpellcastingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .spellcasting.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexSpellsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/spells', toValue(params)] as const
}

export function getApiClassesIndexSpellsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['spells']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexSpellsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .spells.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexSpellsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexSpellsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .spells.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClassesIndexSubclassesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
) {
  return ['api', '/api/classes/{index}/subclasses', toValue(params)] as const
}

export function getApiClassesIndexSubclassesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.classes>['subclasses']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClassesIndexSubclassesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .classes(toValue(params))
        .subclasses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.classes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClassesIndexSubclassesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiClassesIndexSubclassesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .classes(toValue(params))
          .subclasses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiConditionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.conditions>[0]>,
) {
  return ['api', '/api/conditions/{index}', toValue(params)] as const
}

export function getApiConditionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.conditions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiConditionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .conditions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.conditions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConditionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConditionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .conditions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDamageTypesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['damage-types']>[0]>,
) {
  return ['api', '/api/damage-types/{index}', toValue(params)] as const
}

export function getApiDamageTypesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['damage-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['damage-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDamageTypesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['damage-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['damage-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDamageTypesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiDamageTypesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['damage-types'](toValue(params)).get({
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

export function getApiEquipmentCategoriesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['equipment-categories']>[0]>,
) {
  return ['api', '/api/equipment-categories/{index}', toValue(params)] as const
}

export function getApiEquipmentCategoriesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['equipment-categories']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['equipment-categories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEquipmentCategoriesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['equipment-categories'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['equipment-categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEquipmentCategoriesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiEquipmentCategoriesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['equipment-categories'](toValue(params)).get({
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

export function getApiEquipmentIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.equipment>[0]>,
) {
  return ['api', '/api/equipment/{index}', toValue(params)] as const
}

export function getApiEquipmentIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.equipment>[0]>,
  options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEquipmentIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .equipment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.equipment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEquipmentIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEquipmentIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .equipment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFeatsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.feats>[0]>,
) {
  return ['api', '/api/feats/{index}', toValue(params)] as const
}

export function getApiFeatsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.feats>[0]>,
  options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFeatsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .feats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFeatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.feats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFeatsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFeatsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .feats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFeaturesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.features>[0]>,
) {
  return ['api', '/api/features/{index}', toValue(params)] as const
}

export function getApiFeaturesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.features>[0]>,
  options?: Parameters<ReturnType<typeof client.api.features>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFeaturesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .features(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.features>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFeaturesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFeaturesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .features(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLanguagesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.languages>[0]>,
) {
  return ['api', '/api/languages/{index}', toValue(params)] as const
}

export function getApiLanguagesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.languages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLanguagesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .languages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.languages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLanguagesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLanguagesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .languages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiMagicItemsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-items']>[0]>,
) {
  return ['api', '/api/magic-items/{index}', toValue(params)] as const
}

export function getApiMagicItemsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-items']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMagicItemsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['magic-items'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMagicItemsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMagicItemsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['magic-items'](toValue(params)).get({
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

export function getApiMagicSchoolsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-schools']>[0]>,
) {
  return ['api', '/api/magic-schools/{index}', toValue(params)] as const
}

export function getApiMagicSchoolsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-schools']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['magic-schools']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMagicSchoolsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['magic-schools'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['magic-schools']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMagicSchoolsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiMagicSchoolsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['magic-schools'](toValue(params)).get({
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

export function getApiMonstersQueryKey(options?: Parameters<typeof client.api.monsters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/monsters', keyArgs] as const
}

export function getApiMonstersQueryOptions(
  options?: Parameters<typeof client.api.monsters.get>[0],
) {
  return {
    queryKey: getApiMonstersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.monsters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMonsters<
  TData = Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monsters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMonstersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monsters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMonstersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.monsters.get({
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

export function getApiMonstersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monsters>[0]>,
) {
  return ['api', '/api/monsters/{index}', toValue(params)] as const
}

export function getApiMonstersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.monsters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMonstersIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .monsters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.monsters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMonstersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMonstersIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .monsters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProficienciesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.proficiencies>[0]>,
) {
  return ['api', '/api/proficiencies/{index}', toValue(params)] as const
}

export function getApiProficienciesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.proficiencies>[0]>,
  options?: Parameters<ReturnType<typeof client.api.proficiencies>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProficienciesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .proficiencies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.proficiencies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProficienciesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiProficienciesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .proficiencies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRacesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
) {
  return ['api', '/api/races/{index}', toValue(params)] as const
}

export function getApiRacesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: Parameters<ReturnType<typeof client.api.races>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRacesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .races(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRacesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRacesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRacesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .races(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRacesIndexProficienciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
) {
  return ['api', '/api/races/{index}/proficiencies', toValue(params)] as const
}

export function getApiRacesIndexProficienciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: Parameters<ReturnType<typeof client.api.races>['proficiencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRacesIndexProficienciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .races(toValue(params))
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRacesIndexProficienciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRacesIndexProficienciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .races(toValue(params))
          .proficiencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRacesIndexSubracesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
) {
  return ['api', '/api/races/{index}/subraces', toValue(params)] as const
}

export function getApiRacesIndexSubracesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: Parameters<ReturnType<typeof client.api.races>['subraces']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRacesIndexSubracesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .races(toValue(params))
        .subraces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRacesIndexSubracesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRacesIndexSubracesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .races(toValue(params))
          .subraces.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRacesIndexTraitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
) {
  return ['api', '/api/races/{index}/traits', toValue(params)] as const
}

export function getApiRacesIndexTraitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: Parameters<ReturnType<typeof client.api.races>['traits']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRacesIndexTraitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .races(toValue(params))
        .traits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.races>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRacesIndexTraitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRacesIndexTraitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .races(toValue(params))
          .traits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiRuleSectionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['rule-sections']>[0]>,
) {
  return ['api', '/api/rule-sections/{index}', toValue(params)] as const
}

export function getApiRuleSectionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['rule-sections']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['rule-sections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRuleSectionsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['rule-sections'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['rule-sections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRuleSectionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiRuleSectionsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['rule-sections'](toValue(params)).get({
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

export function getApiRulesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rules>[0]>,
) {
  return ['api', '/api/rules/{index}', toValue(params)] as const
}

export function getApiRulesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRulesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRulesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRulesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSkillsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.skills>[0]>,
) {
  return ['api', '/api/skills/{index}', toValue(params)] as const
}

export function getApiSkillsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.skills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSkillsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .skills(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSkillsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.skills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSkillsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSkillsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .skills(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSpellsQueryKey(options?: Parameters<typeof client.api.spells.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/spells', keyArgs] as const
}

export function getApiSpellsQueryOptions(options?: Parameters<typeof client.api.spells.get>[0]) {
  return {
    queryKey: getApiSpellsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.spells.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSpells<
  TData = Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spells.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSpellsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spells.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSpellsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.spells.get({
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

export function getApiSpellsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.spells>[0]>,
) {
  return ['api', '/api/spells/{index}', toValue(params)] as const
}

export function getApiSpellsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.spells>[0]>,
  options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSpellsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .spells(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSpellsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.spells>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSpellsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSpellsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .spells(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubclassesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
) {
  return ['api', '/api/subclasses/{index}', toValue(params)] as const
}

export function getApiSubclassesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubclassesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubclassesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubclassesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubclassesIndexFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
) {
  return ['api', '/api/subclasses/{index}/features', toValue(params)] as const
}

export function getApiSubclassesIndexFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subclasses>['features']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubclassesIndexFeaturesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subclasses(toValue(params))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubclassesIndexFeaturesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSubclassesIndexFeaturesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subclasses(toValue(params))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
) {
  return ['api', '/api/subclasses/{index}/levels', toValue(params)] as const
}

export function getApiSubclassesIndexLevelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subclasses>['levels']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubclassesIndexLevelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subclasses(toValue(params))
        .levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubclassesIndexLevelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSubclassesIndexLevelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subclasses(toValue(params))
          .levels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsSubclassLevelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
) {
  return [
    'api',
    '/api/subclasses/{index}/levels/{subclass_level}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiSubclassesIndexLevelsSubclassLevelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubclassesIndexLevelsSubclassLevelQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subclasses(toValue(params))
        .levels(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSubclassesIndexLevelsSubclassLevelQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subclasses(toValue(params))
          .levels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
) {
  return [
    'api',
    '/api/subclasses/{index}/levels/{subclass_level}/features',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subclasses(toValue(params))
        .levels(toValue(params2))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subclasses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subclasses(toValue(params))
          .levels(toValue(params2))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubracesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
) {
  return ['api', '/api/subraces/{index}', toValue(params)] as const
}

export function getApiSubracesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubracesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subraces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubracesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSubracesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subraces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubracesIndexProficienciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
) {
  return ['api', '/api/subraces/{index}/proficiencies', toValue(params)] as const
}

export function getApiSubracesIndexProficienciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subraces>['proficiencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubracesIndexProficienciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subraces(toValue(params))
        .proficiencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubracesIndexProficienciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSubracesIndexProficienciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subraces(toValue(params))
          .proficiencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiSubracesIndexTraitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
) {
  return ['api', '/api/subraces/{index}/traits', toValue(params)] as const
}

export function getApiSubracesIndexTraitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.subraces>['traits']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSubracesIndexTraitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .subraces(toValue(params))
        .traits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.subraces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSubracesIndexTraitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiSubracesIndexTraitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .subraces(toValue(params))
          .traits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTraitsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.traits>[0]>,
) {
  return ['api', '/api/traits/{index}', toValue(params)] as const
}

export function getApiTraitsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.traits>[0]>,
  options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTraitsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .traits(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTraitsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.traits>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTraitsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTraitsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .traits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWeaponPropertiesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['weapon-properties']>[0]>,
) {
  return ['api', '/api/weapon-properties/{index}', toValue(params)] as const
}

export function getApiWeaponPropertiesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['weapon-properties']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api)['weapon-properties']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWeaponPropertiesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['weapon-properties'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['weapon-properties']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWeaponPropertiesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiWeaponPropertiesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['weapon-properties'](toValue(params)).get({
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

export function getApiEndpointQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>) {
  return ['api', '/api/{endpoint}', toValue(params)] as const
}

export function getApiEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  options?: Parameters<ReturnType<typeof client.api>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEndpointQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .api(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEndpointQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .api(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
