import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getNodeKey() {
  return ['node'] as const
}

export function getNodeApiQueryKey() {
  return ['node', '/node/api'] as const
}

export function getNodeApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.api.get>>['error'], null>,
>(options?: Parameters<typeof client.node.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeApiQueryKey>
  >({
    queryKey: getNodeApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeApi<
  TData = Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeApi<
  TData = Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeAttestationsQueryKey() {
  return ['node', '/node/attestations'] as const
}

export function getNodeAttestationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.get>>['error'], null>,
>(options?: Parameters<typeof client.node.attestations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.attestations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeAttestationsQueryKey>
  >({
    queryKey: getNodeAttestationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.attestations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeAttestationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.attestations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeAttestationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeAttestationsSelfQueryKey() {
  return ['node', '/node/attestations/self'] as const
}

export function getNodeAttestationsSelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.self.get>>['error'], null>,
>(options?: Parameters<typeof client.node.attestations.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.attestations.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeAttestationsSelfQueryKey>
  >({
    queryKey: getNodeAttestationsSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.attestations.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeAttestationsSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.attestations.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeAttestationsSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeAttestationsSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeAttestationsSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.attestations.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.attestations.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.attestations.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeAttestationsSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeAttestationsSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeBackupQueryKey() {
  return ['node', '/node/backup'] as const
}

export function getNodeBackupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.backup.get>>['error'], null>,
>(options?: Parameters<typeof client.node.backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeBackupQueryKey>
  >({
    queryKey: getNodeBackupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeBackup<
  TData = Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeBackupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeBackupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeBackup<
  TData = Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeBackupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeBackupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeCommitQueryKey(options?: Parameters<typeof client.node.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/commit', keyArgs] as const
}

export function getNodeCommitQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.commit.get>>['error'], null>,
>(options?: Parameters<typeof client.node.commit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeCommitQueryKey>
  >({
    queryKey: getNodeCommitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeCommit<
  TData = Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeCommitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeCommit<
  TData = Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeCommitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeConfigQueryKey() {
  return ['node', '/node/config'] as const
}

export function getNodeConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.config.get>>['error'], null>,
>(options?: Parameters<typeof client.node.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeConfigQueryKey>
  >({
    queryKey: getNodeConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeConfig<
  TData = Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeConfig<
  TData = Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeConsensusQueryKey() {
  return ['node', '/node/consensus'] as const
}

export function getNodeConsensusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.consensus.get>>['error'], null>,
>(options?: Parameters<typeof client.node.consensus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeConsensusQueryKey>
  >({
    queryKey: getNodeConsensusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.consensus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeConsensus<
  TData = Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.consensus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeConsensusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.consensus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeConsensusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeConsensus<
  TData = Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.consensus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeConsensusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.consensus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeConsensusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeHistoricalCacheQueryKey() {
  return ['node', '/node/historical_cache'] as const
}

export function getNodeHistoricalCacheQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.historical_cache.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.historical_cache.get>>['error'], null>,
>(options?: Parameters<typeof client.node.historical_cache.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.historical_cache.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeHistoricalCacheQueryKey>
  >({
    queryKey: getNodeHistoricalCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.historical_cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeHistoricalCache<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.historical_cache.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.historical_cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.historical_cache.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeHistoricalCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.historical_cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeHistoricalCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeHistoricalCache<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.historical_cache.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.historical_cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.historical_cache.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeHistoricalCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.historical_cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeHistoricalCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeIndexStrategiesQueryKey() {
  return ['node', '/node/index/strategies'] as const
}

export function getNodeIndexStrategiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.index.strategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.index.strategies.get>>['error'], null>,
>(options?: Parameters<typeof client.node.index.strategies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.index.strategies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeIndexStrategiesQueryKey>
  >({
    queryKey: getNodeIndexStrategiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.index.strategies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeIndexStrategies<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.index.strategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.index.strategies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.index.strategies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeIndexStrategiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.index.strategies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeIndexStrategiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeIndexStrategies<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.index.strategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.index.strategies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.index.strategies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeIndexStrategiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.index.strategies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeIndexStrategiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeJsMetricsQueryKey() {
  return ['node', '/node/js_metrics'] as const
}

export function getNodeJsMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.js_metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.node.js_metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeJsMetricsQueryKey>
  >({
    queryKey: getNodeJsMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.js_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeJsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.js_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeJsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.js_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeJsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeJsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.js_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeJsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.js_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeJsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeJwtKeysRefreshMetricsQueryKey() {
  return ['node', '/node/jwt_keys/refresh/metrics'] as const
}

export function getNodeJwtKeysRefreshMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.jwt_keys.refresh.metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeJwtKeysRefreshMetricsQueryKey>
  >({
    queryKey: getNodeJwtKeysRefreshMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.jwt_keys.refresh.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeJwtKeysRefreshMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeJwtKeysRefreshMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.jwt_keys.refresh.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeJwtKeysRefreshMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeJwtKeysRefreshMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeJwtKeysRefreshMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.jwt_keys.refresh.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeJwtKeysRefreshMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeLedgerChunkQueryKey(
  options: Parameters<typeof client.node.ledger_chunk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/ledger_chunk', keyArgs] as const
}

export function getNodeLedgerChunkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>['error'], null>,
>(options: Parameters<typeof client.node.ledger_chunk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeLedgerChunkQueryKey>
  >({
    queryKey: getNodeLedgerChunkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ledger_chunk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeLedgerChunk<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNodeLedgerChunkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeLedgerChunk<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNodeLedgerChunkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadNodeLedgerChunkQueryKey(
  options: Parameters<typeof client.node.ledger_chunk.head>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/ledger_chunk', keyArgs] as const
}

export function getHeadNodeLedgerChunkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>['error'], null>,
>(options: Parameters<typeof client.node.ledger_chunk.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodeLedgerChunkQueryKey>
  >({
    queryKey: getHeadNodeLedgerChunkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ledger_chunk.head({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodeLedgerChunk<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHeadNodeLedgerChunkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadNodeLedgerChunk<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.ledger_chunk.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ledger_chunk.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHeadNodeLedgerChunkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeLedgerChunkCommittedPrefixChunkNameQueryKey(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
) {
  return ['node', '/node/ledger_chunk/committed_prefix/{chunk_name}', params] as const
}

export function getNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
  >({
    queryKey: getNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ledger_chunk
        .committed_prefix(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeLedgerChunkCommittedPrefixChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeLedgerChunkCommittedPrefixChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
) {
  return ['node', '/node/ledger_chunk/committed_prefix/{chunk_name}', params] as const
}

export function getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
  >({
    queryKey: getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ledger_chunk
        .committed_prefix(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodeLedgerChunkCommittedPrefixChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadNodeLedgerChunkCommittedPrefixChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk.committed_prefix>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNodeLedgerChunkChunkNameQueryKey(
  params: Parameters<typeof client.node.ledger_chunk>[0],
) {
  return ['node', '/node/ledger_chunk/{chunk_name}', params] as const
}

export function getNodeLedgerChunkChunkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeLedgerChunkChunkNameQueryKey>
  >({
    queryKey: getNodeLedgerChunkChunkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node
        .ledger_chunk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeLedgerChunkChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeLedgerChunkChunkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeLedgerChunkChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeLedgerChunkChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeLedgerChunkChunkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadNodeLedgerChunkChunkNameQueryKey(
  params: Parameters<typeof client.node.ledger_chunk>[0],
) {
  return ['node', '/node/ledger_chunk/{chunk_name}', params] as const
}

export function getHeadNodeLedgerChunkChunkNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodeLedgerChunkChunkNameQueryKey>
  >({
    queryKey: getHeadNodeLedgerChunkChunkNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node
        .ledger_chunk(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodeLedgerChunkChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadNodeLedgerChunkChunkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadNodeLedgerChunkChunkName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.ledger_chunk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeLedgerChunkChunkNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadNodeLedgerChunkChunkNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNodeMetricsQueryKey() {
  return ['node', '/node/metrics'] as const
}

export function getNodeMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.node.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeMetricsQueryKey>
  >({
    queryKey: getNodeMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNetworkQueryKey() {
  return ['node', '/node/network'] as const
}

export function getNodeNetworkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.get>>['error'], null>,
>(options?: Parameters<typeof client.node.network.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkQueryKey>
  >({
    queryKey: getNodeNetworkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNetworkNodesQueryKey(
  options?: Parameters<typeof client.node.network.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/network/nodes', keyArgs] as const
}

export function getNodeNetworkNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.node.network.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.network.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkNodesQueryKey>
  >({
    queryKey: getNodeNetworkNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetworkNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.network.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNetworkNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNetworkNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.network.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNetworkNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNetworkNodesPrimaryQueryKey() {
  return ['node', '/node/network/nodes/primary'] as const
}

export function getNodeNetworkNodesPrimaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.network.nodes.primary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkNodesPrimaryQueryKey>
  >({
    queryKey: getNodeNetworkNodesPrimaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network.nodes.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetworkNodesPrimary<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesPrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNetworkNodesPrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNetworkNodesPrimary<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesPrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNetworkNodesPrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNetworkNodesSelfQueryKey() {
  return ['node', '/node/network/nodes/self'] as const
}

export function getNodeNetworkNodesSelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.self.get>>['error'], null>,
>(options?: Parameters<typeof client.node.network.nodes.self.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkNodesSelfQueryKey>
  >({
    queryKey: getNodeNetworkNodesSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network.nodes.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetworkNodesSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNetworkNodesSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNetworkNodesSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.nodes.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNetworkNodesSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNetworkNodesNodeIdQueryKey(
  params: Parameters<typeof client.node.network.nodes>[0],
) {
  return ['node', '/node/network/nodes/{node_id}', params] as const
}

export function getNodeNetworkNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.network.nodes>[0],
  options?: Parameters<ReturnType<typeof client.node.network.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkNodesNodeIdQueryKey>
  >({
    queryKey: getNodeNetworkNodesNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetworkNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.network.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.network.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeNetworkNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeNetworkNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.network.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.network.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeNetworkNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNodeNetworkNodesNodeIdMutationKey() {
  return ['node', '/node/network/nodes/{node_id}', 'DELETE'] as const
}

export function getDeleteNodeNetworkNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.node.network.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.node.network.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.node.network.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodeNetworkNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.node.network.nodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodeNetworkNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.node.network.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.node.network.nodes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.node.network.nodes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNodeNetworkNodesNodeIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodeNetworkRemovableNodesQueryKey() {
  return ['node', '/node/network/removable_nodes'] as const
}

export function getNodeNetworkRemovableNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.network.removable_nodes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNetworkRemovableNodesQueryKey>
  >({
    queryKey: getNodeNetworkRemovableNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.network.removable_nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNetworkRemovableNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkRemovableNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.removable_nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNetworkRemovableNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNetworkRemovableNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNetworkRemovableNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.removable_nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNetworkRemovableNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodePrimaryQueryKey() {
  return ['node', '/node/primary'] as const
}

export function getNodePrimaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.get>>['error'], null>,
>(options?: Parameters<typeof client.node.primary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodePrimaryQueryKey>
  >({
    queryKey: getNodePrimaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodePrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodePrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodePrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodePrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadNodePrimaryQueryKey() {
  return ['node', '/node/primary'] as const
}

export function getHeadNodePrimaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.head>>['error'], null>,
>(options?: Parameters<typeof client.node.primary.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodePrimaryQueryKey>
  >({
    queryKey: getHeadNodePrimaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.primary.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodePrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadNodePrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodePrimaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadNodePrimaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeQuotesQueryKey() {
  return ['node', '/node/quotes'] as const
}

export function getNodeQuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.get>>['error'], null>,
>(options?: Parameters<typeof client.node.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeQuotesQueryKey>
  >({
    queryKey: getNodeQuotesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeQuotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeQuotesSelfQueryKey() {
  return ['node', '/node/quotes/self'] as const
}

export function getNodeQuotesSelfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.self.get>>['error'], null>,
>(options?: Parameters<typeof client.node.quotes.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeQuotesSelfQueryKey>
  >({
    queryKey: getNodeQuotesSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.quotes.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeQuotesSelf<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeQuotesSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeQuotesSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeQuotesSelf<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeQuotesSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeQuotesSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeReadyAppQueryKey() {
  return ['node', '/node/ready/app'] as const
}

export function getNodeReadyAppQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.app.get>>['error'], null>,
>(options?: Parameters<typeof client.node.ready.app.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeReadyAppQueryKey>
  >({
    queryKey: getNodeReadyAppQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ready.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeReadyApp<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReadyAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeReadyAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeReadyApp<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReadyAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeReadyAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeReadyGovQueryKey() {
  return ['node', '/node/ready/gov'] as const
}

export function getNodeReadyGovQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.gov.get>>['error'], null>,
>(options?: Parameters<typeof client.node.ready.gov.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeReadyGovQueryKey>
  >({
    queryKey: getNodeReadyGovQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.ready.gov.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeReadyGov<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.gov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReadyGovQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.gov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeReadyGovQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeReadyGov<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.gov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReadyGovQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.gov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeReadyGovQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeReceiptQueryKey(options: Parameters<typeof client.node.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/receipt', keyArgs] as const
}

export function getNodeReceiptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.get>>['error'], null>,
>(options: Parameters<typeof client.node.receipt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeReceiptQueryKey>
  >({
    queryKey: getNodeReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReceiptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNodeReceiptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReceiptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNodeReceiptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeReceiptCoseQueryKey(
  options: Parameters<typeof client.node.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/receipt/cose', keyArgs] as const
}

export function getNodeReceiptCoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.receipt.cose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.cose.get>>['error'], null>,
>(options: Parameters<typeof client.node.receipt.cose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.receipt.cose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeReceiptCoseQueryKey>
  >({
    queryKey: getNodeReceiptCoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeReceiptCose<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.receipt.cose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.receipt.cose.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReceiptCoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNodeReceiptCoseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeReceiptCose<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.receipt.cose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.receipt.cose.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeReceiptCoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNodeReceiptCoseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeSelfSignedCertificateQueryKey() {
  return ['node', '/node/self_signed_certificate'] as const
}

export function getNodeSelfSignedCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.self_signed_certificate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeSelfSignedCertificateQueryKey>
  >({
    queryKey: getNodeSelfSignedCertificateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.self_signed_certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeSelfSignedCertificate<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSelfSignedCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.self_signed_certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeSelfSignedCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeSelfSignedCertificate<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSelfSignedCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.self_signed_certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeSelfSignedCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeServiceConfigurationQueryKey() {
  return ['node', '/node/service/configuration'] as const
}

export function getNodeServiceConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.service.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.service.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeServiceConfigurationQueryKey>
  >({
    queryKey: getNodeServiceConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.service.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeServiceConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.service.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeServiceConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.service.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeServiceConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeServiceConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.service.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeServiceConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.service.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeServiceConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeServicePreviousIdentityQueryKey() {
  return ['node', '/node/service/previous_identity'] as const
}

export function getNodeServicePreviousIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.node.service.previous_identity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeServicePreviousIdentityQueryKey>
  >({
    queryKey: getNodeServicePreviousIdentityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.service.previous_identity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeServicePreviousIdentity<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeServicePreviousIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.service.previous_identity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeServicePreviousIdentityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeServicePreviousIdentity<
  TData = Extract<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.node.service.previous_identity.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeServicePreviousIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.service.previous_identity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeServicePreviousIdentityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNodeSnapshotQueryKey(options?: Parameters<typeof client.node.snapshot.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/snapshot', keyArgs] as const
}

export function getNodeSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.node.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeSnapshotQueryKey>
  >({
    queryKey: getNodeSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadNodeSnapshotQueryKey(
  options?: Parameters<typeof client.node.snapshot.head>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/snapshot', keyArgs] as const
}

export function getHeadNodeSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.head>>['error'], null>,
>(options?: Parameters<typeof client.node.snapshot.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodeSnapshotQueryKey>
  >({
    queryKey: getHeadNodeSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.snapshot.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadNodeSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadNodeSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeSnapshotSnapshotNameQueryKey(
  params: Parameters<typeof client.node.snapshot>[0],
) {
  return ['node', '/node/snapshot/{snapshot_name}', params] as const
}

export function getNodeSnapshotSnapshotNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: Parameters<ReturnType<typeof client.node.snapshot>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeSnapshotSnapshotNameQueryKey>
  >({
    queryKey: getNodeSnapshotSnapshotNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node
        .snapshot(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeSnapshotSnapshotName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSnapshotSnapshotNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.snapshot>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeSnapshotSnapshotNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeSnapshotSnapshotName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeSnapshotSnapshotNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.snapshot>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeSnapshotSnapshotNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadNodeSnapshotSnapshotNameQueryKey(
  params: Parameters<typeof client.node.snapshot>[0],
) {
  return ['node', '/node/snapshot/{snapshot_name}', params] as const
}

export function getHeadNodeSnapshotSnapshotNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: Parameters<ReturnType<typeof client.node.snapshot>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadNodeSnapshotSnapshotNameQueryKey>
  >({
    queryKey: getHeadNodeSnapshotSnapshotNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node
        .snapshot(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadNodeSnapshotSnapshotName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeSnapshotSnapshotNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.snapshot>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadNodeSnapshotSnapshotNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadNodeSnapshotSnapshotName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node.snapshot>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadNodeSnapshotSnapshotNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node.snapshot>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadNodeSnapshotSnapshotNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNodeSnapshotCreateMutationKey() {
  return ['node', '/node/snapshot:create', 'POST'] as const
}

export function getPostNodeSnapshotCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.node)['snapshot:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.node)['snapshot:create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.node)['snapshot:create']['post']>[0]
      options?: Parameters<(typeof client.node)['snapshot:create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodeSnapshotCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.node['snapshot:create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodeSnapshotCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.node)['snapshot:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.node)['snapshot:create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.node)['snapshot:create']['post']>[0]
          options?: Parameters<(typeof client.node)['snapshot:create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodeSnapshotCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodeStateQueryKey() {
  return ['node', '/node/state'] as const
}

export function getNodeStateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.state.get>>['error'], null>,
>(options?: Parameters<typeof client.node.state.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeStateQueryKey>
  >({
    queryKey: getNodeStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeState<
  TData = Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeState<
  TData = Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeTxQueryKey(options: Parameters<typeof client.node.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/tx', keyArgs] as const
}

export function getNodeTxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.tx.get>>['error'], null>,
>(options: Parameters<typeof client.node.tx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeTxQueryKey>
  >({
    queryKey: getNodeTxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeTx<
  TData = Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeTxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNodeTxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeTx<
  TData = Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeTxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNodeTxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeVersionQueryKey() {
  return ['node', '/node/version'] as const
}

export function getNodeVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.version.get>>['error'], null>,
>(options?: Parameters<typeof client.node.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeVersionQueryKey>
  >({
    queryKey: getNodeVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodeVersion<
  TData = Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeVersion<
  TData = Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
