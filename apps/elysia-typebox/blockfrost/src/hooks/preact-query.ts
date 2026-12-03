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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getBlocksKey() {
  return ['blocks'] as const
}

export function getEpochsKey() {
  return ['epochs'] as const
}

export function getGenesisKey() {
  return ['genesis'] as const
}

export function getGovernanceKey() {
  return ['governance'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getIpfsKey() {
  return ['ipfs'] as const
}

export function getMempoolKey() {
  return ['mempool'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getPoolsKey() {
  return ['pools'] as const
}

export function getScriptsKey() {
  return ['scripts'] as const
}

export function getTxKey() {
  return ['tx'] as const
}

export function getTxsKey() {
  return ['txs'] as const
}

export function getUtilsKey() {
  return ['utils'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthClockQueryKey() {
  return ['health', '/health/clock'] as const
}

export function getHealthClockQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.clock.get>>['error'], null>,
>(options?: Parameters<typeof client.health.clock.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthClockQueryKey>
  >({
    queryKey: getHealthClockQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthClock<
  TData = Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthClockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthClockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthClock<
  TData = Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthClockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthClockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlocksLatestQueryKey() {
  return ['blocks', '/blocks/latest'] as const
}

export function getBlocksLatestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.blocks.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksLatestQueryKey>
  >({
    queryKey: getBlocksLatestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocks.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksLatest<
  TData = Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlocksLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlocksLatest<
  TData = Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlocksLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlocksLatestTxsQueryKey(
  options?: Parameters<typeof client.blocks.latest.txs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/latest/txs', keyArgs] as const
}

export function getBlocksLatestTxsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>['error'], null>,
>(options?: Parameters<typeof client.blocks.latest.txs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksLatestTxsQueryKey>
  >({
    queryKey: getBlocksLatestTxsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocks.latest.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksLatestTxs<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlocksLatestTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlocksLatestTxs<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlocksLatestTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlocksLatestTxsCborQueryKey(
  options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/latest/txs/cbor', keyArgs] as const
}

export function getBlocksLatestTxsCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>['error'], null>,
>(options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksLatestTxsCborQueryKey>
  >({
    queryKey: getBlocksLatestTxsCborQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocks.latest.txs.cbor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksLatestTxsCbor<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestTxsCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlocksLatestTxsCborQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlocksLatestTxsCbor<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksLatestTxsCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlocksLatestTxsCborQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlocksHashOrNumberQueryKey(params: Parameters<typeof client.blocks>[0]) {
  return ['blocks', '/blocks/{hash_or_number}', params] as const
}

export function getBlocksHashOrNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberQueryKey>
  >({
    queryKey: getBlocksHashOrNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlocksHashOrNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlocksHashOrNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlocksHashOrNumberNextQueryKey(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/next', params, keyArgs] as const
}

export function getBlocksHashOrNumberNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberNextQueryKey>
  >({
    queryKey: getBlocksHashOrNumberNextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksHashOrNumberNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksHashOrNumberNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberPreviousQueryKey(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/previous', params, keyArgs] as const
}

export function getBlocksHashOrNumberPreviousQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberPreviousQueryKey>
  >({
    queryKey: getBlocksHashOrNumberPreviousQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksHashOrNumberPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksHashOrNumberPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksSlotSlotNumberQueryKey(params: Parameters<typeof client.blocks.slot>[0]) {
  return ['blocks', '/blocks/slot/{slot_number}', params] as const
}

export function getBlocksSlotSlotNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.slot>[0],
  options?: Parameters<ReturnType<typeof client.blocks.slot>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksSlotSlotNumberQueryKey>
  >({
    queryKey: getBlocksSlotSlotNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocks
        .slot(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.slot>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksSlotSlotNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks.slot>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksSlotSlotNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.slot>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksSlotSlotNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks.slot>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksSlotSlotNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksEpochEpochNumberSlotSlotNumberQueryKey(
  params: Parameters<typeof client.blocks.epoch>[0],
  params2: Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0],
) {
  return ['blocks', '/blocks/epoch/{epoch_number}/slot/{slot_number}', params, params2] as const
}

export function getBlocksEpochEpochNumberSlotSlotNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.epoch>[0],
  params2: Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksEpochEpochNumberSlotSlotNumberQueryKey>
  >({
    queryKey: getBlocksEpochEpochNumberSlotSlotNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blocks
        .epoch(params)
        .slot(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksEpochEpochNumberSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.epoch>[0],
  params2: Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksEpochEpochNumberSlotSlotNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksEpochEpochNumberSlotSlotNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksEpochEpochNumberSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks.epoch>[0],
  params2: Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksEpochEpochNumberSlotSlotNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksEpochEpochNumberSlotSlotNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberTxsQueryKey(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/txs', params, keyArgs] as const
}

export function getBlocksHashOrNumberTxsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberTxsQueryKey>
  >({
    queryKey: getBlocksHashOrNumberTxsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumberTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksHashOrNumberTxsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumberTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksHashOrNumberTxsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberTxsCborQueryKey(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/txs/cbor', params, keyArgs] as const
}

export function getBlocksHashOrNumberTxsCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberTxsCborQueryKey>
  >({
    queryKey: getBlocksHashOrNumberTxsCborQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .txs.cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumberTxsCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberTxsCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksHashOrNumberTxsCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumberTxsCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberTxsCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksHashOrNumberTxsCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberAddressesQueryKey(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/addresses', params, keyArgs] as const
}

export function getBlocksHashOrNumberAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlocksHashOrNumberAddressesQueryKey>
  >({
    queryKey: getBlocksHashOrNumberAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blocks(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlocksHashOrNumberAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlocksHashOrNumberAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlocksHashOrNumberAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlocksHashOrNumberAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlocksHashOrNumberAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesisQueryKey() {
  return ['genesis', '/genesis'] as const
}

export function getGenesisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genesis.get>>['error'], null>,
>(options?: Parameters<typeof client.genesis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenesisQueryKey>
  >({
    queryKey: getGenesisQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genesis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGenesis<
  TData = Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genesis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenesisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenesisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenesis<
  TData = Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genesis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenesisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenesisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovernanceCommitteeQueryKey() {
  return ['governance', '/governance/committee'] as const
}

export function getGovernanceCommitteeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.committee.get>>['error'], null>,
>(options?: Parameters<typeof client.governance.committee.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.governance.committee.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceCommitteeQueryKey>
  >({
    queryKey: getGovernanceCommitteeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance.committee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceCommittee<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.committee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.committee.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovernanceCommitteeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovernanceCommittee<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.committee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.committee.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovernanceCommitteeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovernanceCommitteeVotesQueryKey(
  options?: Parameters<typeof client.governance.committee.votes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/committee/votes', keyArgs] as const
}

export function getGovernanceCommitteeVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.governance.committee.votes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceCommitteeVotesQueryKey>
  >({
    queryKey: getGovernanceCommitteeVotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance.committee.votes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceCommitteeVotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.votes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovernanceCommitteeVotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovernanceCommitteeVotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.votes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovernanceCommitteeVotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovernanceCommitteeCcIdVotesQueryKey(
  params: Parameters<typeof client.governance.committee>[0],
  options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/committee/{cc_id}/votes', params, keyArgs] as const
}

export function getGovernanceCommitteeCcIdVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.committee>[0],
  options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceCommitteeCcIdVotesQueryKey>
  >({
    queryKey: getGovernanceCommitteeCcIdVotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .committee(params)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceCommitteeCcIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.committee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeCcIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceCommitteeCcIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceCommitteeCcIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.committee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceCommitteeCcIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceCommitteeCcIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceDrepsQueryKey(
  options?: Parameters<typeof client.governance.dreps.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps', keyArgs] as const
}

export function getGovernanceDrepsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.dreps.get>>['error'], null>,
>(options?: Parameters<typeof client.governance.dreps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsQueryKey>
  >({
    queryKey: getGovernanceDrepsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance.dreps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDreps<
  TData = Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.dreps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.dreps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovernanceDrepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovernanceDreps<
  TData = Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.dreps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.dreps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovernanceDrepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdQueryKey(
  params: Parameters<typeof client.governance.dreps>[0],
) {
  return ['governance', '/governance/dreps/{drep_id}', params] as const
}

export function getGovernanceDrepsDrepIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsDrepIdQueryKey>
  >({
    queryKey: getGovernanceDrepsDrepIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .dreps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDrepsDrepId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceDrepsDrepIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceDrepsDrepId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceDrepsDrepIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdDelegatorsQueryKey(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/delegators', params, keyArgs] as const
}

export function getGovernanceDrepsDrepIdDelegatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsDrepIdDelegatorsQueryKey>
  >({
    queryKey: getGovernanceDrepsDrepIdDelegatorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .dreps(params)
        .delegators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDrepsDrepIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdDelegatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceDrepsDrepIdDelegatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceDrepsDrepIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdDelegatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceDrepsDrepIdDelegatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdMetadataQueryKey(
  params: Parameters<typeof client.governance.dreps>[0],
) {
  return ['governance', '/governance/dreps/{drep_id}/metadata', params] as const
}

export function getGovernanceDrepsDrepIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsDrepIdMetadataQueryKey>
  >({
    queryKey: getGovernanceDrepsDrepIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .dreps(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDrepsDrepIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceDrepsDrepIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceDrepsDrepIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceDrepsDrepIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdUpdatesQueryKey(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/updates', params, keyArgs] as const
}

export function getGovernanceDrepsDrepIdUpdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsDrepIdUpdatesQueryKey>
  >({
    queryKey: getGovernanceDrepsDrepIdUpdatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .dreps(params)
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDrepsDrepIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceDrepsDrepIdUpdatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceDrepsDrepIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceDrepsDrepIdUpdatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdVotesQueryKey(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/votes', params, keyArgs] as const
}

export function getGovernanceDrepsDrepIdVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceDrepsDrepIdVotesQueryKey>
  >({
    queryKey: getGovernanceDrepsDrepIdVotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .dreps(params)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceDrepsDrepIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceDrepsDrepIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceDrepsDrepIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.dreps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceDrepsDrepIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceDrepsDrepIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsQueryKey(
  options?: Parameters<typeof client.governance.proposals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/proposals', keyArgs] as const
}

export function getGovernanceProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.proposals.get>>['error'], null>,
>(options?: Parameters<typeof client.governance.proposals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.governance.proposals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsQueryKey>
  >({
    queryKey: getGovernanceProposalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance.proposals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.proposals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.proposals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovernanceProposalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovernanceProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.proposals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.governance.proposals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovernanceProposalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
) {
  return ['governance', '/governance/proposals/{tx_hash}/{cert_index}', params, params2] as const
}

export function getGovernanceProposalsTxHashCertIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsTxHashCertIndexQueryKey>
  >({
    queryKey: getGovernanceProposalsTxHashCertIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsTxHashCertIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsTxHashCertIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexParametersQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
) {
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/parameters',
    params,
    params2,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexParametersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsTxHashCertIndexParametersQueryKey>
  >({
    queryKey: getGovernanceProposalsTxHashCertIndexParametersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)(params2)
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsTxHashCertIndexParameters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexParametersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsTxHashCertIndexParameters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexParametersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/withdrawals',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey>
  >({
    queryKey: getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)(params2)
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsTxHashCertIndexWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexWithdrawalsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsTxHashCertIndexWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexWithdrawalsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexVotesQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/votes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsTxHashCertIndexVotesQueryKey>
  >({
    queryKey: getGovernanceProposalsTxHashCertIndexVotesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)(params2)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsTxHashCertIndexVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexVotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsTxHashCertIndexVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexVotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexMetadataQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
) {
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/metadata',
    params,
    params2,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexMetadataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsTxHashCertIndexMetadataQueryKey>
  >({
    queryKey: getGovernanceProposalsTxHashCertIndexMetadataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)(params2)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsTxHashCertIndexMetadata<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexMetadataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsTxHashCertIndexMetadata<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  params2: Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsTxHashCertIndexMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsTxHashCertIndexMetadataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
) {
  return ['governance', '/governance/proposals/{gov_action_id}', params] as const
}

export function getGovernanceProposalsGovActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsGovActionIdQueryKey>
  >({
    queryKey: getGovernanceProposalsGovActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsGovActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsGovActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsGovActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsGovActionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdParametersQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
) {
  return ['governance', '/governance/proposals/{gov_action_id}/parameters', params] as const
}

export function getGovernanceProposalsGovActionIdParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['parameters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsGovActionIdParametersQueryKey>
  >({
    queryKey: getGovernanceProposalsGovActionIdParametersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsGovActionIdParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsGovActionIdParametersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsGovActionIdParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsGovActionIdParametersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdWithdrawalsQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{gov_action_id}/withdrawals',
    params,
    keyArgs,
  ] as const
}

export function getGovernanceProposalsGovActionIdWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsGovActionIdWithdrawalsQueryKey>
  >({
    queryKey: getGovernanceProposalsGovActionIdWithdrawalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsGovActionIdWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsGovActionIdWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsGovActionIdWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsGovActionIdWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdVotesQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/proposals/{gov_action_id}/votes', params, keyArgs] as const
}

export function getGovernanceProposalsGovActionIdVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsGovActionIdVotesQueryKey>
  >({
    queryKey: getGovernanceProposalsGovActionIdVotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsGovActionIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsGovActionIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsGovActionIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsGovActionIdVotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdMetadataQueryKey(
  params: Parameters<typeof client.governance.proposals>[0],
) {
  return ['governance', '/governance/proposals/{gov_action_id}/metadata', params] as const
}

export function getGovernanceProposalsGovActionIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: Parameters<ReturnType<typeof client.governance.proposals>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovernanceProposalsGovActionIdMetadataQueryKey>
  >({
    queryKey: getGovernanceProposalsGovActionIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.governance
        .proposals(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovernanceProposalsGovActionIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovernanceProposalsGovActionIdMetadataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovernanceProposalsGovActionIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.governance.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovernanceProposalsGovActionIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovernanceProposalsGovActionIdMetadataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEpochsLatestQueryKey() {
  return ['epochs', '/epochs/latest'] as const
}

export function getEpochsLatestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.epochs.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsLatestQueryKey>
  >({
    queryKey: getEpochsLatestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.epochs.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsLatest<
  TData = Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsLatest<
  TData = Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsLatestParametersQueryKey() {
  return ['epochs', '/epochs/latest/parameters'] as const
}

export function getEpochsLatestParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>['error'], null>,
>(options?: Parameters<typeof client.epochs.latest.parameters.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsLatestParametersQueryKey>
  >({
    queryKey: getEpochsLatestParametersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.epochs.latest.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsLatestParameters<
  TData = Extract<
    Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsLatestParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsLatestParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsLatestParameters<
  TData = Extract<
    Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsLatestParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsLatestParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsNumberQueryKey(params: Parameters<typeof client.epochs>[0]) {
  return ['epochs', '/epochs/{number}', params] as const
}

export function getEpochsNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberQueryKey>
  >({
    queryKey: getEpochsNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsNumberNextQueryKey(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/next', params, keyArgs] as const
}

export function getEpochsNumberNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberNextQueryKey>
  >({
    queryKey: getEpochsNumberNextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsNumberNextQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsNumberNextQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsNumberPreviousQueryKey(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/previous', params, keyArgs] as const
}

export function getEpochsNumberPreviousQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberPreviousQueryKey>
  >({
    queryKey: getEpochsNumberPreviousQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpochsNumberPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpochsNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpochsNumberPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEpochsNumberStakesQueryKey(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/stakes', params, keyArgs] as const
}

export function getEpochsNumberStakesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberStakesQueryKey>
  >({
    queryKey: getEpochsNumberStakesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .stakes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberStakesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsNumberStakesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsNumberStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberStakesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsNumberStakesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsNumberStakesPoolIdQueryKey(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['stakes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/stakes/{pool_id}', params, params2, keyArgs] as const
}

export function getEpochsNumberStakesPoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['stakes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberStakesPoolIdQueryKey>
  >({
    queryKey: getEpochsNumberStakesPoolIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .stakes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberStakesPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['stakes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberStakesPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpochsNumberStakesPoolIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpochsNumberStakesPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['stakes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberStakesPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpochsNumberStakesPoolIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEpochsNumberBlocksQueryKey(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/blocks', params, keyArgs] as const
}

export function getEpochsNumberBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberBlocksQueryKey>
  >({
    queryKey: getEpochsNumberBlocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpochsNumberBlocksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpochsNumberBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpochsNumberBlocksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpochsNumberBlocksPoolIdQueryKey(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['blocks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/blocks/{pool_id}', params, params2, keyArgs] as const
}

export function getEpochsNumberBlocksPoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['blocks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberBlocksPoolIdQueryKey>
  >({
    queryKey: getEpochsNumberBlocksPoolIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .blocks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberBlocksPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['blocks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberBlocksPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpochsNumberBlocksPoolIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpochsNumberBlocksPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  params2: Parameters<ReturnType<typeof client.epochs>['blocks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberBlocksPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpochsNumberBlocksPoolIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEpochsNumberParametersQueryKey(params: Parameters<typeof client.epochs>[0]) {
  return ['epochs', '/epochs/{number}/parameters', params] as const
}

export function getEpochsNumberParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: Parameters<ReturnType<typeof client.epochs>['parameters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpochsNumberParametersQueryKey>
  >({
    queryKey: getEpochsNumberParametersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .epochs(params)
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpochsNumberParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEpochsNumberParametersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpochsNumberParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.epochs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpochsNumberParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEpochsNumberParametersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTxsHashQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}', params] as const
}

export function getTxsHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashQueryKey>
  >({
    queryKey: getTxsHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashUtxosQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/utxos', params] as const
}

export function getTxsHashUtxosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashUtxosQueryKey>
  >({
    queryKey: getTxsHashUtxosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashUtxosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashUtxosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashStakesQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/stakes', params] as const
}

export function getTxsHashStakesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashStakesQueryKey>
  >({
    queryKey: getTxsHashStakesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .stakes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashStakesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashStakesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashStakesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashStakesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashDelegationsQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/delegations', params] as const
}

export function getTxsHashDelegationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashDelegationsQueryKey>
  >({
    queryKey: getTxsHashDelegationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .delegations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashDelegationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashDelegationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashDelegationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashDelegationsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashWithdrawalsQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/withdrawals', params] as const
}

export function getTxsHashWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashWithdrawalsQueryKey>
  >({
    queryKey: getTxsHashWithdrawalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashWithdrawalsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashWithdrawalsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashMirsQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/mirs', params] as const
}

export function getTxsHashMirsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashMirsQueryKey>
  >({
    queryKey: getTxsHashMirsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .mirs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMirsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashMirsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMirsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashMirsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashPoolUpdatesQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/pool_updates', params] as const
}

export function getTxsHashPoolUpdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashPoolUpdatesQueryKey>
  >({
    queryKey: getTxsHashPoolUpdatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .pool_updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashPoolUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashPoolUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashPoolUpdatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashPoolUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashPoolUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashPoolUpdatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashPoolRetiresQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/pool_retires', params] as const
}

export function getTxsHashPoolRetiresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashPoolRetiresQueryKey>
  >({
    queryKey: getTxsHashPoolRetiresQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .pool_retires.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashPoolRetires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashPoolRetiresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashPoolRetiresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashPoolRetires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashPoolRetiresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashPoolRetiresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashMetadataQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/metadata', params] as const
}

export function getTxsHashMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashMetadataQueryKey>
  >({
    queryKey: getTxsHashMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashMetadataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashMetadataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashMetadataCborQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/metadata/cbor', params] as const
}

export function getTxsHashMetadataCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['metadata']['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashMetadataCborQueryKey>
  >({
    queryKey: getTxsHashMetadataCborQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .metadata.cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashMetadataCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMetadataCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTxsHashMetadataCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTxsHashMetadataCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashMetadataCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTxsHashMetadataCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTxsHashRedeemersQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/redeemers', params] as const
}

export function getTxsHashRedeemersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashRedeemersQueryKey>
  >({
    queryKey: getTxsHashRedeemersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .redeemers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashRedeemersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashRedeemersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashRedeemersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashRedeemersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTxsHashRequiredSignersQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/required_signers', params] as const
}

export function getTxsHashRequiredSignersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['required_signers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashRequiredSignersQueryKey>
  >({
    queryKey: getTxsHashRequiredSignersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .required_signers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashRequiredSigners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashRequiredSignersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['required_signers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTxsHashRequiredSignersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTxsHashRequiredSigners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashRequiredSignersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['required_signers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTxsHashRequiredSignersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTxsHashCborQueryKey(params: Parameters<typeof client.txs>[0]) {
  return ['txs', '/txs/{hash}/cbor', params] as const
}

export function getTxsHashCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTxsHashCborQueryKey>
  >({
    queryKey: getTxsHashCborQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .txs(params)
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTxsHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTxsHashCborQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTxsHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.txs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTxsHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTxsHashCborQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTxSubmitMutationKey() {
  return ['tx', '/tx/submit', 'POST'] as const
}

export function getPostTxSubmitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tx.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tx.submit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tx.submit.post>[0]
      options?: Parameters<typeof client.tx.submit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTxSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tx.submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTxSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.tx.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tx.submit.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tx.submit.post>[0]
          options?: Parameters<typeof client.tx.submit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTxSubmitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{stake_address}', params] as const
}

export function getAccountsStakeAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressQueryKey>
  >({
    queryKey: getAccountsStakeAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressRewardsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/rewards', params, keyArgs] as const
}

export function getAccountsStakeAddressRewardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressRewardsQueryKey>
  >({
    queryKey: getAccountsStakeAddressRewardsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .rewards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressRewards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressRewardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressRewardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressRewards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressRewardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressRewardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressHistoryQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/history', params, keyArgs] as const
}

export function getAccountsStakeAddressHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressHistoryQueryKey>
  >({
    queryKey: getAccountsStakeAddressHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressDelegationsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/delegations', params, keyArgs] as const
}

export function getAccountsStakeAddressDelegationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressDelegationsQueryKey>
  >({
    queryKey: getAccountsStakeAddressDelegationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .delegations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressDelegationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressDelegationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressDelegationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressDelegationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressRegistrationsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/registrations', params, keyArgs] as const
}

export function getAccountsStakeAddressRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressRegistrationsQueryKey>
  >({
    queryKey: getAccountsStakeAddressRegistrationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressRegistrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressRegistrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressRegistrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressRegistrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressWithdrawalsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/withdrawals', params, keyArgs] as const
}

export function getAccountsStakeAddressWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressWithdrawalsQueryKey>
  >({
    queryKey: getAccountsStakeAddressWithdrawalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressWithdrawalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressWithdrawalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressMirsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/mirs', params, keyArgs] as const
}

export function getAccountsStakeAddressMirsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressMirsQueryKey>
  >({
    queryKey: getAccountsStakeAddressMirsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .mirs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressMirsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressMirsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressMirsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressMirsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/addresses', params, keyArgs] as const
}

export function getAccountsStakeAddressAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressAddressesQueryKey>
  >({
    queryKey: getAccountsStakeAddressAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesAssetsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/addresses/assets', params, keyArgs] as const
}

export function getAccountsStakeAddressAddressesAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressAddressesAssetsQueryKey>
  >({
    queryKey: getAccountsStakeAddressAddressesAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .addresses.assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressAddressesAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressAddressesAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressAddressesAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressAddressesAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesTotalQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{stake_address}/addresses/total', params] as const
}

export function getAccountsStakeAddressAddressesTotalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['total']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressAddressesTotalQueryKey>
  >({
    queryKey: getAccountsStakeAddressAddressesTotalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .addresses.total.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressAddressesTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['total']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressAddressesTotalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressAddressesTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressAddressesTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['total']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressAddressesTotalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressUtxosQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/utxos', params, keyArgs] as const
}

export function getAccountsStakeAddressUtxosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressUtxosQueryKey>
  >({
    queryKey: getAccountsStakeAddressUtxosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsStakeAddressTransactionsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/transactions', params, keyArgs] as const
}

export function getAccountsStakeAddressTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsStakeAddressTransactionsQueryKey>
  >({
    queryKey: getAccountsStakeAddressTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsStakeAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsStakeAddressTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsStakeAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsStakeAddressTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsStakeAddressTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMempoolQueryKey(options?: Parameters<typeof client.mempool.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mempool', '/mempool', keyArgs] as const
}

export function getMempoolQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mempool.get>>['error'], null>,
>(options?: Parameters<typeof client.mempool.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMempoolQueryKey>
  >({
    queryKey: getMempoolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mempool.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMempool<
  TData = Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mempool.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mempool.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMempoolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMempool<
  TData = Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mempool.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mempool.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMempoolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMempoolHashQueryKey(params: Parameters<typeof client.mempool>[0]) {
  return ['mempool', '/mempool/{hash}', params] as const
}

export function getMempoolHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mempool>[0],
  options?: Parameters<ReturnType<typeof client.mempool>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMempoolHashQueryKey>
  >({
    queryKey: getMempoolHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mempool(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMempoolHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mempool>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMempoolHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMempoolHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mempool>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMempoolHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMempoolAddressesAddressQueryKey(
  params: Parameters<typeof client.mempool.addresses>[0],
  options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mempool', '/mempool/addresses/{address}', params, keyArgs] as const
}

export function getMempoolAddressesAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mempool.addresses>[0],
  options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMempoolAddressesAddressQueryKey>
  >({
    queryKey: getMempoolAddressesAddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mempool
        .addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMempoolAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mempool.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolAddressesAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMempoolAddressesAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMempoolAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mempool.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMempoolAddressesAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMempoolAddressesAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMetadataTxsLabelsQueryKey(
  options?: Parameters<typeof client.metadata.txs.labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata/txs/labels', keyArgs] as const
}

export function getMetadataTxsLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.txs.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.txs.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.txs.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTxsLabelsQueryKey>
  >({
    queryKey: getMetadataTxsLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.txs.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetadataTxsLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.txs.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.txs.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetadataTxsLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetadataTxsLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.txs.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.txs.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetadataTxsLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetadataTxsLabelsLabelQueryKey(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata/txs/labels/{label}', params, keyArgs] as const
}

export function getMetadataTxsLabelsLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTxsLabelsLabelQueryKey>
  >({
    queryKey: getMetadataTxsLabelsLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.txs
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetadataTxsLabelsLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTxsLabelsLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTxsLabelsLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTxsLabelsLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMetadataTxsLabelsLabelCborQueryKey(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata/txs/labels/{label}/cbor', params, keyArgs] as const
}

export function getMetadataTxsLabelsLabelCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataTxsLabelsLabelCborQueryKey>
  >({
    queryKey: getMetadataTxsLabelsLabelCborQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.txs
        .labels(params)
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetadataTxsLabelsLabelCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsLabelCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataTxsLabelsLabelCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataTxsLabelsLabelCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.txs.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataTxsLabelsLabelCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataTxsLabelsLabelCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressQueryKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{address}', params] as const
}

export function getAddressesAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressQueryKey>
  >({
    queryKey: getAddressesAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddressesAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddressesAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAddressesAddressExtendedQueryKey(
  params: Parameters<typeof client.addresses>[0],
) {
  return ['addresses', '/addresses/{address}/extended', params] as const
}

export function getAddressesAddressExtendedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['extended']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressExtendedQueryKey>
  >({
    queryKey: getAddressesAddressExtendedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .extended.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressExtended<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressExtendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['extended']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressExtendedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressExtended<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressExtendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['extended']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressExtendedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressTotalQueryKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{address}/total', params] as const
}

export function getAddressesAddressTotalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['total']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressTotalQueryKey>
  >({
    queryKey: getAddressesAddressTotalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .total.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['total']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressTotalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['total']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressTotalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressUtxosQueryKey(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/utxos', params, keyArgs] as const
}

export function getAddressesAddressUtxosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressUtxosQueryKey>
  >({
    queryKey: getAddressesAddressUtxosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressUtxosAssetQueryKey(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['utxos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/utxos/{asset}', params, params2, keyArgs] as const
}

export function getAddressesAddressUtxosAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['utxos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressUtxosAssetQueryKey>
  >({
    queryKey: getAddressesAddressUtxosAssetQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .utxos(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressUtxosAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['utxos']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressUtxosAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressUtxosAssetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressUtxosAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  params2: Parameters<ReturnType<typeof client.addresses>['utxos']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressUtxosAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressUtxosAssetQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressTxsQueryKey(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/txs', params, keyArgs] as const
}

export function getAddressesAddressTxsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressTxsQueryKey>
  >({
    queryKey: getAddressesAddressTxsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressTxsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressTxsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAddressesAddressTransactionsQueryKey(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/transactions', params, keyArgs] as const
}

export function getAddressesAddressTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesAddressTransactionsQueryKey>
  >({
    queryKey: getAddressesAddressTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddressesAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAddressesAddressTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAddressesAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddressesAddressTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAddressesAddressTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPoolsQueryKey(options?: Parameters<typeof client.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools', keyArgs] as const
}

export function getPoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(options?: Parameters<typeof client.pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsQueryKey>
  >({
    queryKey: getPoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsExtendedQueryKey(
  options?: Parameters<typeof client.pools.extended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/extended', keyArgs] as const
}

export function getPoolsExtendedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.extended.get>>['error'], null>,
>(options?: Parameters<typeof client.pools.extended.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsExtendedQueryKey>
  >({
    queryKey: getPoolsExtendedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pools.extended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsExtended<
  TData = Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.extended.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsExtendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.extended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsExtendedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsExtended<
  TData = Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.extended.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsExtendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.extended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsExtendedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsRetiredQueryKey(options?: Parameters<typeof client.pools.retired.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/retired', keyArgs] as const
}

export function getPoolsRetiredQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retired.get>>['error'], null>,
>(options?: Parameters<typeof client.pools.retired.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsRetiredQueryKey>
  >({
    queryKey: getPoolsRetiredQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pools.retired.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsRetired<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retired.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsRetiredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retired.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsRetiredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsRetired<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retired.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsRetiredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retired.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsRetiredQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsRetiringQueryKey(
  options?: Parameters<typeof client.pools.retiring.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/retiring', keyArgs] as const
}

export function getPoolsRetiringQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retiring.get>>['error'], null>,
>(options?: Parameters<typeof client.pools.retiring.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsRetiringQueryKey>
  >({
    queryKey: getPoolsRetiringQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pools.retiring.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsRetiring<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retiring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsRetiringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retiring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsRetiringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsRetiring<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retiring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsRetiringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retiring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsRetiringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdQueryKey(params: Parameters<typeof client.pools>[0]) {
  return ['pools', '/pools/{pool_id}', params] as const
}

export function getPoolsPoolIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdQueryKey>
  >({
    queryKey: getPoolsPoolIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdHistoryQueryKey(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/history', params, keyArgs] as const
}

export function getPoolsPoolIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdHistoryQueryKey>
  >({
    queryKey: getPoolsPoolIdHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdMetadataQueryKey(params: Parameters<typeof client.pools>[0]) {
  return ['pools', '/pools/{pool_id}/metadata', params] as const
}

export function getPoolsPoolIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdMetadataQueryKey>
  >({
    queryKey: getPoolsPoolIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPoolsPoolIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPoolsPoolIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPoolsPoolIdRelaysQueryKey(params: Parameters<typeof client.pools>[0]) {
  return ['pools', '/pools/{pool_id}/relays', params] as const
}

export function getPoolsPoolIdRelaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdRelaysQueryKey>
  >({
    queryKey: getPoolsPoolIdRelaysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .relays.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdRelays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdRelaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdRelaysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdRelays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdRelaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdRelaysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdDelegatorsQueryKey(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/delegators', params, keyArgs] as const
}

export function getPoolsPoolIdDelegatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdDelegatorsQueryKey>
  >({
    queryKey: getPoolsPoolIdDelegatorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .delegators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdDelegatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPoolsPoolIdDelegatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdDelegatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPoolsPoolIdDelegatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPoolsPoolIdBlocksQueryKey(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/blocks', params, keyArgs] as const
}

export function getPoolsPoolIdBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdBlocksQueryKey>
  >({
    queryKey: getPoolsPoolIdBlocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdBlocksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdBlocksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdUpdatesQueryKey(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/updates', params, keyArgs] as const
}

export function getPoolsPoolIdUpdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdUpdatesQueryKey>
  >({
    queryKey: getPoolsPoolIdUpdatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdUpdatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdUpdatesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoolsPoolIdVotesQueryKey(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/votes', params, keyArgs] as const
}

export function getPoolsPoolIdVotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoolsPoolIdVotesQueryKey>
  >({
    queryKey: getPoolsPoolIdVotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pools(params)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoolsPoolIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoolsPoolIdVotesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoolsPoolIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoolsPoolIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoolsPoolIdVotesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsQueryKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsAssetQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{asset}', params] as const
}

export function getAssetsAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetQueryKey>
  >({
    queryKey: getAssetsAssetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsAssetHistoryQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/history', params, keyArgs] as const
}

export function getAssetsAssetHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetHistoryQueryKey>
  >({
    queryKey: getAssetsAssetHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAssetHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetHistoryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsAssetTxsQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/txs', params, keyArgs] as const
}

export function getAssetsAssetTxsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetTxsQueryKey>
  >({
    queryKey: getAssetsAssetTxsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetTxsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAssetTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetTxsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsAssetTransactionsQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/transactions', params, keyArgs] as const
}

export function getAssetsAssetTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetTransactionsQueryKey>
  >({
    queryKey: getAssetsAssetTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsAssetTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsAssetTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetsAssetAddressesQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/addresses', params, keyArgs] as const
}

export function getAssetsAssetAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetAddressesQueryKey>
  >({
    queryKey: getAssetsAssetAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsAssetAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsAssetAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsAssetAddressesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssetsAssetUtxosQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/utxos', params, keyArgs] as const
}

export function getAssetsAssetUtxosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetUtxosQueryKey>
  >({
    queryKey: getAssetsAssetUtxosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetUtxosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAssetUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetUtxosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsPolicyPolicyIdQueryKey(
  params: Parameters<typeof client.assets.policy>[0],
  options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/policy/{policy_id}', params, keyArgs] as const
}

export function getAssetsPolicyPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets.policy>[0],
  options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsPolicyPolicyIdQueryKey>
  >({
    queryKey: getAssetsPolicyPolicyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets
        .policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsPolicyPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets.policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsPolicyPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssetsPolicyPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssetsPolicyPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets.policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsPolicyPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssetsPolicyPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsQueryKey(options?: Parameters<typeof client.scripts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts', keyArgs] as const
}

export function getScriptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsQueryKey>
  >({
    queryKey: getScriptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScriptsScriptHashQueryKey(params: Parameters<typeof client.scripts>[0]) {
  return ['scripts', '/scripts/{script_hash}', params] as const
}

export function getScriptsScriptHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptHashQueryKey>
  >({
    queryKey: getScriptsScriptHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsScriptHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsScriptHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsScriptHashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScriptsScriptHashJsonQueryKey(params: Parameters<typeof client.scripts>[0]) {
  return ['scripts', '/scripts/{script_hash}/json', params] as const
}

export function getScriptsScriptHashJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptHashJsonQueryKey>
  >({
    queryKey: getScriptsScriptHashJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .json.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptHashJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsScriptHashJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsScriptHashJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsScriptHashJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsScriptHashCborQueryKey(params: Parameters<typeof client.scripts>[0]) {
  return ['scripts', '/scripts/{script_hash}/cbor', params] as const
}

export function getScriptsScriptHashCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptHashCborQueryKey>
  >({
    queryKey: getScriptsScriptHashCborQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsScriptHashCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsScriptHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsScriptHashCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsScriptHashRedeemersQueryKey(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/{script_hash}/redeemers', params, keyArgs] as const
}

export function getScriptsScriptHashRedeemersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptHashRedeemersQueryKey>
  >({
    queryKey: getScriptsScriptHashRedeemersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .redeemers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashRedeemersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsScriptHashRedeemersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsScriptHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashRedeemersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsScriptHashRedeemersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsScriptHashUtxosQueryKey(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/{script_hash}/utxos', params, keyArgs] as const
}

export function getScriptsScriptHashUtxosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptHashUtxosQueryKey>
  >({
    queryKey: getScriptsScriptHashUtxosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsScriptHashUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsScriptHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptHashUtxosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsScriptHashUtxosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsDatumDatumHashQueryKey(
  params: Parameters<typeof client.scripts.datum>[0],
) {
  return ['scripts', '/scripts/datum/{datum_hash}', params] as const
}

export function getScriptsDatumDatumHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: Parameters<ReturnType<typeof client.scripts.datum>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsDatumDatumHashQueryKey>
  >({
    queryKey: getScriptsDatumDatumHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts
        .datum(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsDatumDatumHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsDatumDatumHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsDatumDatumHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsDatumDatumHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsDatumDatumHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsDatumDatumHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScriptsDatumDatumHashCborQueryKey(
  params: Parameters<typeof client.scripts.datum>[0],
) {
  return ['scripts', '/scripts/datum/{datum_hash}/cbor', params] as const
}

export function getScriptsDatumDatumHashCborQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: Parameters<ReturnType<typeof client.scripts.datum>['cbor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsDatumDatumHashCborQueryKey>
  >({
    queryKey: getScriptsDatumDatumHashCborQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts
        .datum(params)
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsDatumDatumHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsDatumDatumHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScriptsDatumDatumHashCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScriptsDatumDatumHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scripts.datum>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsDatumDatumHashCborQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScriptsDatumDatumHashCborQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUtilsAddressesXpubXpubRoleIndexQueryKey(
  params: Parameters<typeof client.utils.addresses.xpub>[0],
  params2: Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0],
) {
  return ['utils', '/utils/addresses/xpub/{xpub}/{role}/{index}', params, params2, params3] as const
}

export function getUtilsAddressesXpubXpubRoleIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.utils.addresses.xpub>[0],
  params2: Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUtilsAddressesXpubXpubRoleIndexQueryKey>
  >({
    queryKey: getUtilsAddressesXpubXpubRoleIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utils.addresses
        .xpub(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUtilsAddressesXpubXpubRoleIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.utils.addresses.xpub>[0],
  params2: Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilsAddressesXpubXpubRoleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUtilsAddressesXpubXpubRoleIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUtilsAddressesXpubXpubRoleIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.utils.addresses.xpub>[0],
  params2: Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilsAddressesXpubXpubRoleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUtilsAddressesXpubXpubRoleIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUtilsTxsEvaluateMutationKey() {
  return ['utils', '/utils/txs/evaluate', 'POST'] as const
}

export function getPostUtilsTxsEvaluateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.utils.txs.evaluate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.utils.txs.evaluate.post>[0]
      options: Parameters<typeof client.utils.txs.evaluate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsTxsEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.txs.evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsTxsEvaluate<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.utils.txs.evaluate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.utils.txs.evaluate.post>[0]
          options: Parameters<typeof client.utils.txs.evaluate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsTxsEvaluateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUtilsTxsEvaluateUtxosMutationKey() {
  return ['utils', '/utils/txs/evaluate/utxos', 'POST'] as const
}

export function getPostUtilsTxsEvaluateUtxosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.utxos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.utils.txs.evaluate.utxos.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.utils.txs.evaluate.utxos.post>[0]
      options: Parameters<typeof client.utils.txs.evaluate.utxos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsTxsEvaluateUtxosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.txs.evaluate.utxos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsTxsEvaluateUtxos<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.utxos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.utils.txs.evaluate.utxos.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.utils.txs.evaluate.utxos.post>[0]
          options: Parameters<typeof client.utils.txs.evaluate.utxos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsTxsEvaluateUtxosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIpfsAddMutationKey() {
  return ['ipfs', '/ipfs/add', 'POST'] as const
}

export function getPostIpfsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipfs.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipfs.add.post>[0]
      options?: Parameters<typeof client.ipfs.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpfsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipfs.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpfsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipfs.add.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipfs.add.post>[0]
          options?: Parameters<typeof client.ipfs.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpfsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpfsGatewayIPFSPathQueryKey(params: Parameters<typeof client.ipfs.gateway>[0]) {
  return ['ipfs', '/ipfs/gateway/{IPFS_path}', params] as const
}

export function getIpfsGatewayIPFSPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.gateway>[0],
  options?: Parameters<ReturnType<typeof client.ipfs.gateway>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpfsGatewayIPFSPathQueryKey>
  >({
    queryKey: getIpfsGatewayIPFSPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipfs
        .gateway(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpfsGatewayIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.gateway>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsGatewayIPFSPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.gateway>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpfsGatewayIPFSPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpfsGatewayIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.gateway>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsGatewayIPFSPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.gateway>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpfsGatewayIPFSPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIpfsPinAddIPFSPathMutationKey() {
  return ['ipfs', '/ipfs/pin/add/{IPFS_path}', 'POST'] as const
}

export function getPostIpfsPinAddIPFSPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipfs.pin.add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipfs.pin.add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ipfs.pin.add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpfsPinAddIPFSPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipfs.pin.add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpfsPinAddIPFSPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipfs.pin.add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipfs.pin.add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ipfs.pin.add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpfsPinAddIPFSPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpfsPinListQueryKey(options?: Parameters<typeof client.ipfs.pin.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipfs', '/ipfs/pin/list', keyArgs] as const
}

export function getIpfsPinListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>['error'], null>,
>(options?: Parameters<typeof client.ipfs.pin.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpfsPinListQueryKey>
  >({
    queryKey: getIpfsPinListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipfs.pin.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpfsPinList<
  TData = Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsPinListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipfs.pin.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpfsPinListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpfsPinList<
  TData = Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsPinListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipfs.pin.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpfsPinListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpfsPinListIPFSPathQueryKey(params: Parameters<typeof client.ipfs.pin.list>[0]) {
  return ['ipfs', '/ipfs/pin/list/{IPFS_path}', params] as const
}

export function getIpfsPinListIPFSPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.pin.list>[0],
  options?: Parameters<ReturnType<typeof client.ipfs.pin.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpfsPinListIPFSPathQueryKey>
  >({
    queryKey: getIpfsPinListIPFSPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipfs.pin
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpfsPinListIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.pin.list>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsPinListIPFSPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.pin.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIpfsPinListIPFSPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIpfsPinListIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipfs.pin.list>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpfsPinListIPFSPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.pin.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIpfsPinListIPFSPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIpfsPinRemoveIPFSPathMutationKey() {
  return ['ipfs', '/ipfs/pin/remove/{IPFS_path}', 'POST'] as const
}

export function getPostIpfsPinRemoveIPFSPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipfs.pin.remove>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.remove>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipfs.pin.remove>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ipfs.pin.remove>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpfsPinRemoveIPFSPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipfs.pin.remove(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpfsPinRemoveIPFSPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipfs.pin.remove>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.remove>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipfs.pin.remove>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ipfs.pin.remove>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpfsPinRemoveIPFSPathMutationOptions<TError, TOnMutateResult>(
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsEndpointsQueryKey() {
  return ['metrics', '/metrics/endpoints'] as const
}

export function getMetricsEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsEndpointsQueryKey>
  >({
    queryKey: getMetricsEndpointsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.endpoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkQueryKey() {
  return ['network', '/network'] as const
}

export function getNetworkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(options?: Parameters<typeof client.network.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkQueryKey>
  >({
    queryKey: getNetworkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkErasQueryKey() {
  return ['network', '/network/eras'] as const
}

export function getNetworkErasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.eras.get>>['error'], null>,
>(options?: Parameters<typeof client.network.eras.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkErasQueryKey>
  >({
    queryKey: getNetworkErasQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.eras.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkEras<
  TData = Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.eras.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkErasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.eras.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkErasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkEras<
  TData = Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.eras.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkErasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.eras.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkErasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
