import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCivicinfoKey() {
  return ['civicinfo'] as const
}

export function getCivicinfoV2DivisionsQueryKey(
  options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/divisions', keyArgs] as const
}

export function getCivicinfoV2DivisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>['error'], null>,
>(options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCivicinfoV2DivisionsQueryKey>
  >({
    queryKey: getCivicinfoV2DivisionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.civicinfo.v2.divisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCivicinfoV2Divisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCivicinfoV2DivisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCivicinfoV2DivisionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCivicinfoV2ElectionsQueryKey() {
  return ['civicinfo', '/civicinfo/v2/elections'] as const
}

export function getCivicinfoV2ElectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>['error'], null>,
>(options?: Parameters<typeof client.civicinfo.v2.elections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCivicinfoV2ElectionsQueryKey>
  >({
    queryKey: getCivicinfoV2ElectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.civicinfo.v2.elections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCivicinfoV2Elections<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCivicinfoV2ElectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.elections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCivicinfoV2ElectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCivicinfoV2RepresentativesQueryKey(
  options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/representatives', keyArgs] as const
}

export function getCivicinfoV2RepresentativesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCivicinfoV2RepresentativesQueryKey>
  >({
    queryKey: getCivicinfoV2RepresentativesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.civicinfo.v2.representatives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCivicinfoV2Representatives<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCivicinfoV2RepresentativesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCivicinfoV2RepresentativesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCivicinfoV2RepresentativesOcdIdQueryKey(
  params: Parameters<typeof client.civicinfo.v2.representatives>[0],
  options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/representatives/{ocdId}', params, keyArgs] as const
}

export function getCivicinfoV2RepresentativesOcdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.civicinfo.v2.representatives>[0],
  options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCivicinfoV2RepresentativesOcdIdQueryKey>
  >({
    queryKey: getCivicinfoV2RepresentativesOcdIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.civicinfo.v2
        .representatives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCivicinfoV2RepresentativesOcdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.civicinfo.v2.representatives>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCivicinfoV2RepresentativesOcdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCivicinfoV2RepresentativesOcdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCivicinfoV2VoterinfoQueryKey(
  options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/voterinfo', keyArgs] as const
}

export function getCivicinfoV2VoterinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>['error'], null>,
>(options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCivicinfoV2VoterinfoQueryKey>
  >({
    queryKey: getCivicinfoV2VoterinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.civicinfo.v2.voterinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCivicinfoV2Voterinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCivicinfoV2VoterinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCivicinfoV2VoterinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
