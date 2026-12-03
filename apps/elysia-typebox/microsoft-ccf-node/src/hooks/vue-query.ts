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

export function getNodeKey() {
  return ['node'] as const
}

export function getNodeApiQueryKey() {
  return ['node', '/node/api'] as const
}

export function getNodeApiQueryOptions(options?: Parameters<typeof client.node.api.get>[0]) {
  return {
    queryKey: getNodeApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeApi<
  TData = Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.api.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.api.get({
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

export function getNodeAttestationsQueryKey() {
  return ['node', '/node/attestations'] as const
}

export function getNodeAttestationsQueryOptions(
  options?: Parameters<typeof client.node.attestations.get>[0],
) {
  return {
    queryKey: getNodeAttestationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.attestations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.attestations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeAttestationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeAttestationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.attestations.get({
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

export function getNodeAttestationsSelfQueryKey() {
  return ['node', '/node/attestations/self'] as const
}

export function getNodeAttestationsSelfQueryOptions(
  options?: Parameters<typeof client.node.attestations.self.get>[0],
) {
  return {
    queryKey: getNodeAttestationsSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.attestations.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.attestations.self.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.attestations.self.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeAttestationsSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.attestations.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeAttestationsSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.attestations.self.get({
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

export function getNodeBackupQueryKey() {
  return ['node', '/node/backup'] as const
}

export function getNodeBackupQueryOptions(options?: Parameters<typeof client.node.backup.get>[0]) {
  return {
    queryKey: getNodeBackupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeBackup<
  TData = Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.backup.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeBackupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.backup.get({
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

export function getNodeCommitQueryKey(options?: Parameters<typeof client.node.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/commit', keyArgs] as const
}

export function getNodeCommitQueryOptions(options?: Parameters<typeof client.node.commit.get>[0]) {
  return {
    queryKey: getNodeCommitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeCommit<
  TData = Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.commit.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeCommitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeCommitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.commit.get({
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

export function getNodeConfigQueryKey() {
  return ['node', '/node/config'] as const
}

export function getNodeConfigQueryOptions(options?: Parameters<typeof client.node.config.get>[0]) {
  return {
    queryKey: getNodeConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeConfig<
  TData = Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.config.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.config.get({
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

export function getNodeConsensusQueryKey() {
  return ['node', '/node/consensus'] as const
}

export function getNodeConsensusQueryOptions(
  options?: Parameters<typeof client.node.consensus.get>[0],
) {
  return {
    queryKey: getNodeConsensusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.consensus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeConsensus<
  TData = Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.consensus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.consensus.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeConsensusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.consensus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeConsensusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.consensus.get({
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

export function getNodeHistoricalCacheQueryKey() {
  return ['node', '/node/historical_cache'] as const
}

export function getNodeHistoricalCacheQueryOptions(
  options?: Parameters<typeof client.node.historical_cache.get>[0],
) {
  return {
    queryKey: getNodeHistoricalCacheQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.historical_cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.historical_cache.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.historical_cache.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeHistoricalCacheQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.historical_cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeHistoricalCacheQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.historical_cache.get({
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

export function getNodeIndexStrategiesQueryKey() {
  return ['node', '/node/index/strategies'] as const
}

export function getNodeIndexStrategiesQueryOptions(
  options?: Parameters<typeof client.node.index.strategies.get>[0],
) {
  return {
    queryKey: getNodeIndexStrategiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.index.strategies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.index.strategies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.index.strategies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeIndexStrategiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.index.strategies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeIndexStrategiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.index.strategies.get({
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

export function getNodeJsMetricsQueryKey() {
  return ['node', '/node/js_metrics'] as const
}

export function getNodeJsMetricsQueryOptions(
  options?: Parameters<typeof client.node.js_metrics.get>[0],
) {
  return {
    queryKey: getNodeJsMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.js_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeJsMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.js_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.js_metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeJsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.js_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeJsMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.js_metrics.get({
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

export function getNodeJwtKeysRefreshMetricsQueryKey() {
  return ['node', '/node/jwt_keys/refresh/metrics'] as const
}

export function getNodeJwtKeysRefreshMetricsQueryOptions(
  options?: Parameters<typeof client.node.jwt_keys.refresh.metrics.get>[0],
) {
  return {
    queryKey: getNodeJwtKeysRefreshMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.jwt_keys.refresh.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.jwt_keys.refresh.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeJwtKeysRefreshMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.jwt_keys.refresh.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeJwtKeysRefreshMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.jwt_keys.refresh.metrics.get({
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

export function getNodeLedgerChunkQueryKey(
  options: Parameters<typeof client.node.ledger_chunk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/ledger_chunk', keyArgs] as const
}

export function getNodeLedgerChunkQueryOptions(
  options: Parameters<typeof client.node.ledger_chunk.get>[0],
) {
  return {
    queryKey: getNodeLedgerChunkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ledger_chunk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.ledger_chunk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.ledger_chunk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeLedgerChunkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeLedgerChunkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ledger_chunk.get({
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

export function getHeadNodeLedgerChunkQueryKey(
  options: Parameters<typeof client.node.ledger_chunk.head>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/ledger_chunk', keyArgs] as const
}

export function getHeadNodeLedgerChunkQueryOptions(
  options: Parameters<typeof client.node.ledger_chunk.head>[0],
) {
  return {
    queryKey: getHeadNodeLedgerChunkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ledger_chunk.head({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.ledger_chunk.head>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.ledger_chunk.head>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadNodeLedgerChunkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.ledger_chunk.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadNodeLedgerChunkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ledger_chunk.head({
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

export function getNodeLedgerChunkCommittedPrefixChunkNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
) {
  return ['node', '/node/ledger_chunk/committed_prefix/{chunk_name}', toValue(params)] as const
}

export function getNodeLedgerChunkCommittedPrefixChunkNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ledger_chunk
        .committed_prefix(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ledger_chunk
          .committed_prefix(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
) {
  return ['node', '/node/ledger_chunk/committed_prefix/{chunk_name}', toValue(params)] as const
}

export function getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ledger_chunk
        .committed_prefix(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk.committed_prefix>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.node.ledger_chunk.committed_prefix>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeadNodeLedgerChunkCommittedPrefixChunkNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ledger_chunk
          .committed_prefix(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodeLedgerChunkChunkNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
) {
  return ['node', '/node/ledger_chunk/{chunk_name}', toValue(params)] as const
}

export function getNodeLedgerChunkChunkNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodeLedgerChunkChunkNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node
        .ledger_chunk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeLedgerChunkChunkNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNodeLedgerChunkChunkNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node
          .ledger_chunk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadNodeLedgerChunkChunkNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
) {
  return ['node', '/node/ledger_chunk/{chunk_name}', toValue(params)] as const
}

export function getHeadNodeLedgerChunkChunkNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
  options?: Parameters<ReturnType<typeof client.node.ledger_chunk>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadNodeLedgerChunkChunkNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node
        .ledger_chunk(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.ledger_chunk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.ledger_chunk>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadNodeLedgerChunkChunkNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeadNodeLedgerChunkChunkNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node
          .ledger_chunk(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodeMetricsQueryKey() {
  return ['node', '/node/metrics'] as const
}

export function getNodeMetricsQueryOptions(
  options?: Parameters<typeof client.node.metrics.get>[0],
) {
  return {
    queryKey: getNodeMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.metrics.get({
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

export function getNodeNetworkQueryKey() {
  return ['node', '/node/network'] as const
}

export function getNodeNetworkQueryOptions(
  options?: Parameters<typeof client.node.network.get>[0],
) {
  return {
    queryKey: getNodeNetworkQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.network.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeNetworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeNetworkQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network.get({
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

export function getNodeNetworkNodesQueryKey(
  options?: Parameters<typeof client.node.network.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/network/nodes', keyArgs] as const
}

export function getNodeNetworkNodesQueryOptions(
  options?: Parameters<typeof client.node.network.nodes.get>[0],
) {
  return {
    queryKey: getNodeNetworkNodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeNetworkNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeNetworkNodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network.nodes.get({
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

export function getNodeNetworkNodesPrimaryQueryKey() {
  return ['node', '/node/network/nodes/primary'] as const
}

export function getNodeNetworkNodesPrimaryQueryOptions(
  options?: Parameters<typeof client.node.network.nodes.primary.get>[0],
) {
  return {
    queryKey: getNodeNetworkNodesPrimaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network.nodes.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.primary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeNetworkNodesPrimaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeNetworkNodesPrimaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network.nodes.primary.get({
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

export function getNodeNetworkNodesSelfQueryKey() {
  return ['node', '/node/network/nodes/self'] as const
}

export function getNodeNetworkNodesSelfQueryOptions(
  options?: Parameters<typeof client.node.network.nodes.self.get>[0],
) {
  return {
    queryKey: getNodeNetworkNodesSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network.nodes.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.network.nodes.self.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeNetworkNodesSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.nodes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeNetworkNodesSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network.nodes.self.get({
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

export function getNodeNetworkNodesNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.network.nodes>[0]>,
) {
  return ['node', '/node/network/nodes/{node_id}', toValue(params)] as const
}

export function getNodeNetworkNodesNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.network.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.node.network.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodeNetworkNodesNodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.network.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.network.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeNetworkNodesNodeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNodeNetworkNodesNodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.node.network.nodes>[0]>) {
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
      const { data, error } = await client.node.network.nodes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.network.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNodeNetworkRemovableNodesQueryOptions(
  options?: Parameters<typeof client.node.network.removable_nodes.get>[0],
) {
  return {
    queryKey: getNodeNetworkRemovableNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.network.removable_nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.network.removable_nodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeNetworkRemovableNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.network.removable_nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeNetworkRemovableNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.network.removable_nodes.get({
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

export function getNodePrimaryQueryKey() {
  return ['node', '/node/primary'] as const
}

export function getNodePrimaryQueryOptions(
  options?: Parameters<typeof client.node.primary.get>[0],
) {
  return {
    queryKey: getNodePrimaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.primary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.primary.get>>, { error: null }>['data'],
          ReturnType<typeof getNodePrimaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodePrimaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.primary.get({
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

export function getHeadNodePrimaryQueryKey() {
  return ['node', '/node/primary'] as const
}

export function getHeadNodePrimaryQueryOptions(
  options?: Parameters<typeof client.node.primary.head>[0],
) {
  return {
    queryKey: getHeadNodePrimaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.primary.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadNodePrimary<
  TData = Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.primary.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.primary.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadNodePrimaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.primary.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadNodePrimaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.primary.head({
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

export function getNodeQuotesQueryKey() {
  return ['node', '/node/quotes'] as const
}

export function getNodeQuotesQueryOptions(options?: Parameters<typeof client.node.quotes.get>[0]) {
  return {
    queryKey: getNodeQuotesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.quotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeQuotesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.quotes.get({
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

export function getNodeQuotesSelfQueryKey() {
  return ['node', '/node/quotes/self'] as const
}

export function getNodeQuotesSelfQueryOptions(
  options?: Parameters<typeof client.node.quotes.self.get>[0],
) {
  return {
    queryKey: getNodeQuotesSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.quotes.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeQuotesSelf<
  TData = Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.quotes.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.quotes.self.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeQuotesSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.quotes.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeQuotesSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.quotes.self.get({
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

export function getNodeReadyAppQueryKey() {
  return ['node', '/node/ready/app'] as const
}

export function getNodeReadyAppQueryOptions(
  options?: Parameters<typeof client.node.ready.app.get>[0],
) {
  return {
    queryKey: getNodeReadyAppQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ready.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeReadyApp<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.ready.app.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeReadyAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeReadyAppQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ready.app.get({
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

export function getNodeReadyGovQueryKey() {
  return ['node', '/node/ready/gov'] as const
}

export function getNodeReadyGovQueryOptions(
  options?: Parameters<typeof client.node.ready.gov.get>[0],
) {
  return {
    queryKey: getNodeReadyGovQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.ready.gov.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeReadyGov<
  TData = Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.ready.gov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.ready.gov.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeReadyGovQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.ready.gov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeReadyGovQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.ready.gov.get({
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

export function getNodeReceiptQueryKey(options: Parameters<typeof client.node.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/receipt', keyArgs] as const
}

export function getNodeReceiptQueryOptions(options: Parameters<typeof client.node.receipt.get>[0]) {
  return {
    queryKey: getNodeReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.receipt.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.receipt.get({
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

export function getNodeReceiptCoseQueryKey(
  options: Parameters<typeof client.node.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/receipt/cose', keyArgs] as const
}

export function getNodeReceiptCoseQueryOptions(
  options: Parameters<typeof client.node.receipt.cose.get>[0],
) {
  return {
    queryKey: getNodeReceiptCoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.receipt.cose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.receipt.cose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeReceiptCoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeReceiptCoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.receipt.cose.get({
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

export function getNodeSelfSignedCertificateQueryKey() {
  return ['node', '/node/self_signed_certificate'] as const
}

export function getNodeSelfSignedCertificateQueryOptions(
  options?: Parameters<typeof client.node.self_signed_certificate.get>[0],
) {
  return {
    queryKey: getNodeSelfSignedCertificateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.self_signed_certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.self_signed_certificate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeSelfSignedCertificateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.self_signed_certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeSelfSignedCertificateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.self_signed_certificate.get({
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

export function getNodeServiceConfigurationQueryKey() {
  return ['node', '/node/service/configuration'] as const
}

export function getNodeServiceConfigurationQueryOptions(
  options?: Parameters<typeof client.node.service.configuration.get>[0],
) {
  return {
    queryKey: getNodeServiceConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.service.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.service.configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.service.configuration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeServiceConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.service.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeServiceConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.service.configuration.get({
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

export function getNodeServicePreviousIdentityQueryKey() {
  return ['node', '/node/service/previous_identity'] as const
}

export function getNodeServicePreviousIdentityQueryOptions(
  options?: Parameters<typeof client.node.service.previous_identity.get>[0],
) {
  return {
    queryKey: getNodeServicePreviousIdentityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.service.previous_identity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.node.service.previous_identity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeServicePreviousIdentityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getNodeServicePreviousIdentityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.service.previous_identity.get({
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

export function getNodeSnapshotQueryKey(options?: Parameters<typeof client.node.snapshot.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/snapshot', keyArgs] as const
}

export function getNodeSnapshotQueryOptions(
  options?: Parameters<typeof client.node.snapshot.get>[0],
) {
  return {
    queryKey: getNodeSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.snapshot.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.snapshot.get({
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

export function getHeadNodeSnapshotQueryKey(
  options?: Parameters<typeof client.node.snapshot.head>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/snapshot', keyArgs] as const
}

export function getHeadNodeSnapshotQueryOptions(
  options?: Parameters<typeof client.node.snapshot.head>[0],
) {
  return {
    queryKey: getHeadNodeSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.snapshot.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadNodeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.snapshot.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.snapshot.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadNodeSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.snapshot.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadNodeSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.snapshot.head({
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

export function getNodeSnapshotSnapshotNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
) {
  return ['node', '/node/snapshot/{snapshot_name}', toValue(params)] as const
}

export function getNodeSnapshotSnapshotNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
  options?: Parameters<ReturnType<typeof client.node.snapshot>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodeSnapshotSnapshotNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node
        .snapshot(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodeSnapshotSnapshotNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNodeSnapshotSnapshotNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node
          .snapshot(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadNodeSnapshotSnapshotNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
) {
  return ['node', '/node/snapshot/{snapshot_name}', toValue(params)] as const
}

export function getHeadNodeSnapshotSnapshotNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
  options?: Parameters<ReturnType<typeof client.node.snapshot>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadNodeSnapshotSnapshotNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node
        .snapshot(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.node.snapshot>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.node.snapshot>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadNodeSnapshotSnapshotNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHeadNodeSnapshotSnapshotNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node
          .snapshot(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getNodeStateQueryOptions(options?: Parameters<typeof client.node.state.get>[0]) {
  return {
    queryKey: getNodeStateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeState<
  TData = Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.state.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeStateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.state.get({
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

export function getNodeTxQueryKey(options: Parameters<typeof client.node.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/tx', keyArgs] as const
}

export function getNodeTxQueryOptions(options: Parameters<typeof client.node.tx.get>[0]) {
  return {
    queryKey: getNodeTxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeTx<
  TData = Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.tx.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeTxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.node.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeTxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.tx.get({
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

export function getNodeVersionQueryKey() {
  return ['node', '/node/version'] as const
}

export function getNodeVersionQueryOptions(
  options?: Parameters<typeof client.node.version.get>[0],
) {
  return {
    queryKey: getNodeVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodeVersion<
  TData = Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.node.version.get>>, { error: null }>['data'],
          ReturnType<typeof getNodeVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodeVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.node.version.get({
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
