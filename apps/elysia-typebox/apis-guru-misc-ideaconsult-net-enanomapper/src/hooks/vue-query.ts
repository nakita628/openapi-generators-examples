import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getEnmKey() {
  return ['enm'] as const
}

export function getSelectKey() {
  return ['select'] as const
}

export function getEnmDbInvestigationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/investigation', toValue(params), keyArgs] as const
}

export function getEnmDbInvestigationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbInvestigationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .investigation.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbInvestigation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbInvestigationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbInvestigationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .investigation.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbQueryCompoundTermRepresentationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['query']['compound']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/query/compound/{term}/{representation}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getEnmDbQueryCompoundTermRepresentationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['query']['compound']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEnmDbQueryCompoundTermRepresentationQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .query.compound(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbQueryCompoundTermRepresentation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['query']['compound']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbQueryCompoundTermRepresentationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEnmDbQueryCompoundTermRepresentationQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .query.compound(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbQuerySimilarityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/similarity', toValue(params), keyArgs] as const
}

export function getEnmDbQuerySimilarityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbQuerySimilarityQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .query.similarity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbQuerySimilarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbQuerySimilarityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbQuerySimilarityQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .query.similarity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbQuerySmartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/smarts', toValue(params), keyArgs] as const
}

export function getEnmDbQuerySmartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbQuerySmartsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .query.smarts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbQuerySmarts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbQuerySmartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbQuerySmartsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .query.smarts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbQueryStudyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/study', toValue(params), keyArgs] as const
}

export function getEnmDbQueryStudyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbQueryStudyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .query.study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbQueryStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbQueryStudyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbQueryStudyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .query.study.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance', toValue(params), keyArgs] as const
}

export function getEnmDbSubstanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbSubstanceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}', toValue(params), toValue(params2), keyArgs] as const
}

export function getEnmDbSubstanceUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceUuidQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstanceUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbSubstanceUuidQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceUuidCompositionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/substance/{uuid}/composition',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEnmDbSubstanceUuidCompositionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceUuidCompositionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance(toValue(params2))
        .composition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstanceUuidComposition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceUuidCompositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEnmDbSubstanceUuidCompositionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance(toValue(params2))
          .composition.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceUuidStructuresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/substance/{uuid}/structures',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEnmDbSubstanceUuidStructuresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceUuidStructuresQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance(toValue(params2))
        .structures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstanceUuidStructures<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceUuidStructuresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEnmDbSubstanceUuidStructuresQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance(toValue(params2))
          .structures.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceUuidStudyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/substance/{uuid}/study',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEnmDbSubstanceUuidStudyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceUuidStudyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance(toValue(params2))
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstanceUuidStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceUuidStudyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnmDbSubstanceUuidStudyQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance(toValue(params2))
          .study.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEnmDbSubstanceUuidStudySummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/substance/{uuid}/studySummary',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEnmDbSubstanceUuidStudySummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEnmDbSubstanceUuidStudySummaryQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .enm(toValue(params))
        .substance(toValue(params2))
        .studySummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnmDbSubstanceUuidStudySummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.enm>['substance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnmDbSubstanceUuidStudySummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEnmDbSubstanceUuidStudySummaryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .enm(toValue(params))
          .substance(toValue(params2))
          .studySummary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelectQueryKey(options?: Parameters<typeof client.select.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['select', '/select', keyArgs] as const
}

export function getSelectQueryOptions(options?: Parameters<typeof client.select.get>[0]) {
  return {
    queryKey: getSelectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.select.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelect<
  TData = Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.select.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
          ReturnType<typeof getSelectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.select.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.select.get({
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

export function getPostSelectMutationKey() {
  return ['select', '/select', 'POST'] as const
}

export function getPostSelectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.select.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.select.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.select.post>[0]
      options?: Parameters<typeof client.select.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.select.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelect<
  TError = Exclude<Awaited<ReturnType<typeof client.select.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.select.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.select.post>[0]
            options?: Parameters<typeof client.select.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSelectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
