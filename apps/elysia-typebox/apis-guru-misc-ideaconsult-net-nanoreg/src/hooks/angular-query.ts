import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getEnmKey() {
  return ['enm'] as const
}

export function getSelectKey() {
  return ['select'] as const
}

export function getEnmDbInvestigationQueryKey(
  params: Parameters<typeof client.enm>[0],
  options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/investigation', params, keyArgs] as const
}

export function getEnmDbInvestigationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbInvestigationQueryKey>
  >({
    queryKey: getEnmDbInvestigationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .investigation.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbInvestigation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbInvestigationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEnmDbInvestigationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnmDbQueryCompoundTermRepresentationQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/query/compound/{term}/{representation}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getEnmDbQueryCompoundTermRepresentationQueryOptions<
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
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getEnmDbQueryCompoundTermRepresentationQueryKey>
  >({
    queryKey: getEnmDbQueryCompoundTermRepresentationQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .query.compound(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbQueryCompoundTermRepresentation<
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
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getEnmDbQueryCompoundTermRepresentationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbQueryCompoundTermRepresentationQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnmDbQuerySimilarityQueryKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/similarity', params, keyArgs] as const
}

export function getEnmDbQuerySimilarityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbQuerySimilarityQueryKey>
  >({
    queryKey: getEnmDbQuerySimilarityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .query.similarity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbQuerySimilarity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbQuerySimilarityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbQuerySimilarityQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getEnmDbQuerySmartsQueryKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/smarts', params, keyArgs] as const
}

export function getEnmDbQuerySmartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbQuerySmartsQueryKey>
  >({
    queryKey: getEnmDbQuerySmartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .query.smarts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbQuerySmarts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbQuerySmartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnmDbQuerySmartsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEnmDbQueryStudyQueryKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/study', params, keyArgs] as const
}

export function getEnmDbQueryStudyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbQueryStudyQueryKey>
  >({
    queryKey: getEnmDbQueryStudyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .query.study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbQueryStudy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbQueryStudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnmDbQueryStudyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEnmDbSubstanceQueryKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance', params, keyArgs] as const
}

export function getEnmDbSubstanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceQueryKey>
  >({
    queryKey: getEnmDbSubstanceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbSubstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnmDbSubstanceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getEnmDbSubstanceUuidQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}', params, params2, keyArgs] as const
}

export function getEnmDbSubstanceUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceUuidQueryKey>
  >({
    queryKey: getEnmDbSubstanceUuidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstanceUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbSubstanceUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbSubstanceUuidQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getEnmDbSubstanceUuidCompositionQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/composition', params, params2, keyArgs] as const
}

export function getEnmDbSubstanceUuidCompositionQueryOptions<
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
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceUuidCompositionQueryKey>
  >({
    queryKey: getEnmDbSubstanceUuidCompositionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance(params2)
        .composition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstanceUuidComposition<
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
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbSubstanceUuidCompositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbSubstanceUuidCompositionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnmDbSubstanceUuidStructuresQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/structures', params, params2, keyArgs] as const
}

export function getEnmDbSubstanceUuidStructuresQueryOptions<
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
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceUuidStructuresQueryKey>
  >({
    queryKey: getEnmDbSubstanceUuidStructuresQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance(params2)
        .structures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstanceUuidStructures<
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
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbSubstanceUuidStructuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbSubstanceUuidStructuresQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEnmDbSubstanceUuidStudyQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/study', params, params2, keyArgs] as const
}

export function getEnmDbSubstanceUuidStudyQueryOptions<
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
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceUuidStudyQueryKey>
  >({
    queryKey: getEnmDbSubstanceUuidStudyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance(params2)
        .study.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstanceUuidStudy<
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
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnmDbSubstanceUuidStudyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbSubstanceUuidStudyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getEnmDbSubstanceUuidStudySummaryQueryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/studySummary', params, params2, keyArgs] as const
}

export function getEnmDbSubstanceUuidStudySummaryQueryOptions<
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
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnmDbSubstanceUuidStudySummaryQueryKey>
  >({
    queryKey: getEnmDbSubstanceUuidStudySummaryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .enm(params)
        .substance(params2)
        .studySummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnmDbSubstanceUuidStudySummary<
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
  params: () => Parameters<typeof client.enm>[0],
  params2: () => Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getEnmDbSubstanceUuidStudySummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnmDbSubstanceUuidStudySummaryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSelectQueryKey(options?: Parameters<typeof client.select.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['select', '/select', keyArgs] as const
}

export function getSelectQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.select.get>>['error'], null>,
>(options?: Parameters<typeof client.select.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelectQueryKey>
  >({
    queryKey: getSelectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.select.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSelect<
  TData = Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.select.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSelectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.select.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSelectQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSelect<
  TError = Exclude<Awaited<ReturnType<typeof client.select.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.select.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.select.post>[0]
          options?: Parameters<typeof client.select.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSelectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
