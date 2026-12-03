import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHealthClock<
  TData = Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.clock.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthClockQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.clock.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthClockQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBlocksLatest<
  TData = Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlocksLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBlocksLatestTxs<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksLatestTxsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlocksLatestTxsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBlocksLatestTxsCbor<
  TData = Extract<
    Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksLatestTxsCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlocksLatestTxsCborQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBlocksHashOrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksHashOrNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberNextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberNextQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksHashOrNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberPreviousQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberPreviousQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks.slot>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksSlotSlotNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks.slot>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksSlotSlotNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksEpochEpochNumberSlotSlotNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks.epoch>[0],
  params2: () => Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksEpochEpochNumberSlotSlotNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksEpochEpochNumberSlotSlotNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createBlocksHashOrNumberTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberTxsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberTxsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksHashOrNumberTxsCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberTxsCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberTxsCborQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBlocksHashOrNumberAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlocksHashOrNumberAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlocksHashOrNumberAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGenesis<
  TData = Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genesis.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenesisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genesis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenesisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGovernanceCommittee<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.committee.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceCommitteeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovernanceCommitteeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGovernanceCommitteeVotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.governance.committee.votes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceCommitteeVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.votes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovernanceCommitteeVotesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGovernanceCommitteeCcIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.committee>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceCommitteeCcIdVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceCommitteeCcIdVotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceDreps<
  TData = Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.dreps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.dreps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovernanceDrepsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGovernanceDrepsDrepId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.dreps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsDrepIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceDrepsDrepIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceDrepsDrepIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.dreps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsDrepIdDelegatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceDrepsDrepIdDelegatorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceDrepsDrepIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.dreps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsDrepIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceDrepsDrepIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceDrepsDrepIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.dreps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsDrepIdUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceDrepsDrepIdUpdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceDrepsDrepIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.dreps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceDrepsDrepIdVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceDrepsDrepIdVotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.governance.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.proposals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.proposals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.proposals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGovernanceProposalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createGovernanceProposalsTxHashCertIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsTxHashCertIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsTxHashCertIndexParameters<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsTxHashCertIndexParametersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsTxHashCertIndexWithdrawals<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsTxHashCertIndexWithdrawalsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsTxHashCertIndexVotes<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsTxHashCertIndexVotesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsTxHashCertIndexMetadata<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  params2: () => Parameters<ReturnType<typeof client.governance.proposals>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsTxHashCertIndexMetadataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsGovActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsGovActionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsGovActionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsGovActionIdParameters<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsGovActionIdParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['parameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsGovActionIdParametersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsGovActionIdWithdrawals<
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
  params: () => Parameters<typeof client.governance.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsGovActionIdWithdrawalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsGovActionIdWithdrawalsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsGovActionIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsGovActionIdVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsGovActionIdVotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGovernanceProposalsGovActionIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.governance.proposals>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGovernanceProposalsGovActionIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.governance.proposals>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGovernanceProposalsGovActionIdMetadataQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createEpochsLatest<
  TData = Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEpochsLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEpochsLatestParameters<
  TData = Extract<
    Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsLatestParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.parameters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEpochsLatestParametersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEpochsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEpochsNumberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createEpochsNumberNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberNextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEpochsNumberNextQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createEpochsNumberPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberPreviousQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberPreviousQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEpochsNumberStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberStakesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberStakesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEpochsNumberStakesPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  params2: () => Parameters<ReturnType<typeof client.epochs>['stakes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberStakesPoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberStakesPoolIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEpochsNumberBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberBlocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberBlocksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEpochsNumberBlocksPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  params2: () => Parameters<ReturnType<typeof client.epochs>['blocks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberBlocksPoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberBlocksPoolIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEpochsNumberParameters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.epochs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEpochsNumberParametersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['parameters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEpochsNumberParametersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashUtxosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashUtxosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashStakes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashStakesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashStakesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashDelegationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashDelegationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashWithdrawalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashWithdrawalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashMirsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashMirsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashPoolUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashPoolUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashPoolUpdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashPoolRetires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashPoolRetiresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashPoolRetiresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashMetadataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashMetadataCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashMetadataCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashMetadataCborQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashRedeemersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashRedeemersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTxsHashRequiredSigners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashRequiredSignersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['required_signers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTxsHashRequiredSignersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTxsHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.txs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTxsHashCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTxsHashCborQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostTxSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.tx.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tx.submit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tx.submit.post>[0]
            options?: Parameters<typeof client.tx.submit.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTxSubmitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccountsStakeAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressRewards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressRewardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressRewardsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressDelegations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressDelegationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressDelegationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressRegistrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressRegistrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressRegistrationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressWithdrawals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressWithdrawalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressWithdrawalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressMirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressMirsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressMirsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressAddressesAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressAddressesAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressAddressesAssetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressAddressesTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressAddressesTotalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['addresses']['total']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressAddressesTotalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressUtxosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressUtxosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsStakeAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsStakeAddressTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsStakeAddressTransactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMempool<
  TData = Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mempool.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMempoolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mempool.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMempoolQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMempoolHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.mempool>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMempoolHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMempoolHashQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMempoolAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mempool.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMempoolAddressesAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMempoolAddressesAddressQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMetadataTxsLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.txs.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTxsLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.txs.labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataTxsLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetadataTxsLabelsLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata.txs.labels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTxsLabelsLabelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTxsLabelsLabelQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMetadataTxsLabelsLabelCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.metadata.txs.labels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataTxsLabelsLabelCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetadataTxsLabelsLabelCborQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesAddressQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAddressesAddressExtended<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressExtendedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['extended']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressExtendedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddressTotal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressTotalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['total']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressTotalQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddressUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressUtxosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressUtxosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddressUtxosAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  params2: () => Parameters<ReturnType<typeof client.addresses>['utxos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressUtxosAssetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressUtxosAssetQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddressTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressTxsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressTxsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAddressesAddressTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesAddressTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAddressesAddressTransactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPoolsExtended<
  TData = Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.extended.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsExtendedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.extended.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsExtendedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPoolsRetired<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retired.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsRetiredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retired.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsRetiredQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPoolsRetiring<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retiring.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsRetiringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retiring.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsRetiringQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPoolsPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsPoolIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPoolsPoolIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPoolsPoolIdHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPoolsPoolIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPoolsPoolIdMetadataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPoolsPoolIdRelays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdRelaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsPoolIdRelaysQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPoolsPoolIdDelegators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdDelegatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPoolsPoolIdDelegatorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPoolsPoolIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdBlocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsPoolIdBlocksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPoolsPoolIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPoolsPoolIdUpdatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPoolsPoolIdVotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pools>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPoolsPoolIdVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPoolsPoolIdVotesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAssetsAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsAssetQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAssetsAssetHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsAssetHistoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAssetsAssetTxs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetTxsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsAssetTxsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAssetsAssetTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsAssetTransactionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAssetsAssetAddresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsAssetAddressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAssetsAssetUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsAssetUtxosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsAssetUtxosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAssetsPolicyPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets.policy>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsPolicyPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsPolicyPolicyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScriptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createScriptsScriptHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsScriptHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScriptsScriptHashQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createScriptsScriptHashJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsScriptHashJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsScriptHashJsonQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScriptsScriptHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsScriptHashCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsScriptHashCborQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScriptsScriptHashRedeemers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsScriptHashRedeemersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsScriptHashRedeemersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScriptsScriptHashUtxos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsScriptHashUtxosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsScriptHashUtxosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScriptsDatumDatumHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts.datum>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsDatumDatumHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsDatumDatumHashQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScriptsDatumDatumHashCbor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scripts.datum>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScriptsDatumDatumHashCborQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts.datum>['cbor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScriptsDatumDatumHashCborQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUtilsAddressesXpubXpubRoleIndex<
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
  params: () => Parameters<typeof client.utils.addresses.xpub>[0],
  params2: () => Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUtilsAddressesXpubXpubRoleIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostUtilsTxsEvaluate<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUtilsTxsEvaluateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUtilsTxsEvaluateUtxos<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.txs.evaluate.utxos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUtilsTxsEvaluateUtxosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIpfsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipfs.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipfs.add.post>[0]
            options?: Parameters<typeof client.ipfs.add.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIpfsAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIpfsGatewayIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ipfs.gateway>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpfsGatewayIPFSPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.gateway>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIpfsGatewayIPFSPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIpfsPinAddIPFSPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ipfs.pin.add>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIpfsPinAddIPFSPathMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIpfsPinList<
  TData = Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpfsPinListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipfs.pin.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpfsPinListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createIpfsPinListIPFSPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ipfs.pin.list>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpfsPinListIPFSPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ipfs.pin.list>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIpfsPinListIPFSPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIpfsPinRemoveIPFSPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ipfs.pin.remove>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIpfsPinRemoveIPFSPathMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.endpoints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsEndpointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.endpoints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsEndpointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNetworkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNetworkEras<
  TData = Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.eras.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNetworkErasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.eras.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworkErasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
