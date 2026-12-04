import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getWellKnownKey() {
  return ['.well-known'] as const
}

export function getDecisionsKey() {
  return ['decisions'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getWellKnownJwksJsonQueryKey() {
  return ['.well-known', '/.well-known/jwks.json'] as const
}

export function getWellKnownJwksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWellKnownJwksJsonQueryKey>
  >({
    queryKey: getWellKnownJwksJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['.well-known']['jwks.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDecisionsQueryKey() {
  return ['decisions', '/decisions'] as const
}

export function getDecisionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.decisions.get>>['error'], null>,
>(options?: Parameters<typeof client.decisions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDecisionsQueryKey>
  >({
    queryKey: getDecisionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.decisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDecisions<
  TData = Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.decisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDecisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.decisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDecisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDecisions<
  TData = Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.decisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.decisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDecisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.decisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDecisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthAliveQueryKey() {
  return ['health', '/health/alive'] as const
}

export function getHealthAliveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(options?: Parameters<typeof client.health.alive.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthAliveQueryKey>
  >({
    queryKey: getHealthAliveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.alive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthAlive<
  TData = Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.alive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.alive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.alive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthReadyQueryKey>
  >({
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRulesQueryKey(options?: Parameters<typeof client.rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules', keyArgs] as const
}

export function getRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesQueryKey>
  >({
    queryKey: getRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRulesIdQueryKey(params: Parameters<typeof client.rules>[0]) {
  return ['rules', '/rules/{id}', params] as const
}

export function getRulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesIdQueryKey>
  >({
    queryKey: getRulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
