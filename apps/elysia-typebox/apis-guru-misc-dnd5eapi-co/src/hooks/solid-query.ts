import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiAbilityScoresIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['ability-scores']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['ability-scores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAbilityScoresIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['ability-scores']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAbilityScoresIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiAlignmentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.alignments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.alignments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAlignmentsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.alignments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAlignmentsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiBackgroundsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.backgrounds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.backgrounds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBackgroundsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.backgrounds>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBackgroundsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClassesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiClassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['features']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexFeaturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['levels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexLevelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['levels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexLevelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexLevelsClassLevel<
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
  params: () => Parameters<typeof client.api.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexLevelsClassLevelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.classes>['levels']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexLevelsClassLevelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexLevelsClassLevelFeatures<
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
  params: () => Parameters<typeof client.api.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['features']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexLevelsClassLevelFeaturesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexLevelsSpellLevelSpells<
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
  params: () => Parameters<typeof client.api.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.api.classes>['levels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getApiClassesIndexLevelsSpellLevelSpellsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.classes>['levels']>['spells']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexLevelsSpellLevelSpellsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexMultiClassing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['multi-classing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexMultiClassingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['multi-classing']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexMultiClassingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexProficienciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['proficiencies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexProficienciesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexSpellcasting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spellcasting']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexSpellcastingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spellcasting']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexSpellcastingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexSpells<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['spells']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexSpellsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['spells']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexSpellsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiClassesIndexSubclasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.classes>['subclasses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClassesIndexSubclassesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.classes>['subclasses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClassesIndexSubclassesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiConditionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.conditions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiConditionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.conditions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiConditionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiDamageTypesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['damage-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['damage-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDamageTypesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['damage-types']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiDamageTypesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiEquipmentCategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['equipment-categories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['equipment-categories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiEquipmentCategoriesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['equipment-categories']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiEquipmentCategoriesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiEquipmentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.equipment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.equipment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiEquipmentIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.equipment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEquipmentIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiFeatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.feats>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.feats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFeatsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.feats>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeatsIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.features>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFeaturesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.features>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeaturesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiLanguagesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.languages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.languages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiLanguagesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.languages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLanguagesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiMagicItemsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['magic-items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMagicItemsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-items']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMagicItemsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMagicSchoolsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['magic-schools']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['magic-schools']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMagicSchoolsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['magic-schools']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMagicSchoolsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiMonsters<
  TData = Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.monsters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.monsters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonstersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.monsters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonstersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiMonstersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.monsters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.monsters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMonstersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.monsters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMonstersIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiProficienciesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.proficiencies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.proficiencies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiProficienciesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.proficiencies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiProficienciesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiRacesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.races>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRacesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRacesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiRacesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.races>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRacesIndexProficienciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['proficiencies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRacesIndexProficienciesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiRacesIndexSubraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.races>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['subraces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRacesIndexSubracesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['subraces']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRacesIndexSubracesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiRacesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.races>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.races>['traits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRacesIndexTraitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.races>['traits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRacesIndexTraitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiRuleSectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['rule-sections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['rule-sections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRuleSectionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['rule-sections']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiRuleSectionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.rules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiRulesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiRulesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSkillsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.skills>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.skills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSkillsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.skills>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSkillsIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSpells<
  TData = Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.spells.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.spells.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSpellsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.spells.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSpellsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiSpellsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.spells>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.spells>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSpellsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.spells>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSpellsIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSubclassesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subclasses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubclassesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubclassesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSubclassesIndexFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subclasses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubclassesIndexFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['features']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubclassesIndexFeaturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSubclassesIndexLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subclasses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subclasses>['levels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubclassesIndexLevelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subclasses>['levels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubclassesIndexLevelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSubclassesIndexLevelsSubclassLevel<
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
  params: () => Parameters<typeof client.api.subclasses>[0],
  params2: () => Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubclassesIndexLevelsSubclassLevelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubclassesIndexLevelsSubclassLevelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSubclassesIndexLevelsSubclassLevelFeatures<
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
  params: () => Parameters<typeof client.api.subclasses>[0],
  params2: () => Parameters<ReturnType<typeof client.api.subclasses>['levels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.subclasses>['levels']>['features']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubclassesIndexLevelsSubclassLevelFeaturesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiSubracesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subraces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubracesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSubracesIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiSubracesIndexProficiencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subraces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['proficiencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubracesIndexProficienciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['proficiencies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubracesIndexProficienciesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiSubracesIndexTraits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.subraces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.subraces>['traits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSubracesIndexTraitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.subraces>['traits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiSubracesIndexTraitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiTraitsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.traits>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.traits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTraitsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.traits>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTraitsIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiWeaponPropertiesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api)['weapon-properties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api)['weapon-properties']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWeaponPropertiesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api)['weapon-properties']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWeaponPropertiesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiEndpointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEndpointQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
