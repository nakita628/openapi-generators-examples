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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getHealthClockQueryKey() {
  return ['health', '/health/clock'] as const
}

export function getHealthClockQueryOptions(
  options?: Parameters<typeof client.health.clock.get>[0],
) {
  return {
    queryKey: getHealthClockQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthClock<
  TData = Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.clock.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthClockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthClockQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.clock.get({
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

export function getBlocksLatestQueryKey() {
  return ['blocks', '/blocks/latest'] as const
}

export function getBlocksLatestQueryOptions(
  options?: Parameters<typeof client.blocks.latest.get>[0],
) {
  return {
    queryKey: getBlocksLatestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocks.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlocksLatest<
  TData = Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blocks.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.blocks.latest.get>>, { error: null }>['data'],
          ReturnType<typeof getBlocksLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlocksLatestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocks.latest.get({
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

export function getBlocksLatestTxsQueryKey(
  options?: Parameters<typeof client.blocks.latest.txs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/latest/txs', keyArgs] as const
}

export function getBlocksLatestTxsQueryOptions(
  options?: Parameters<typeof client.blocks.latest.txs.get>[0],
) {
  return {
    queryKey: getBlocksLatestTxsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocks.latest.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksLatestTxsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlocksLatestTxsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocks.latest.txs.get({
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

export function getBlocksLatestTxsCborQueryKey(
  options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/latest/txs/cbor', keyArgs] as const
}

export function getBlocksLatestTxsCborQueryOptions(
  options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0],
) {
  return {
    queryKey: getBlocksLatestTxsCborQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocks.latest.txs.cbor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.blocks.latest.txs.cbor.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksLatestTxsCborQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blocks.latest.txs.cbor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlocksLatestTxsCborQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocks.latest.txs.cbor.get({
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

export function getBlocksHashOrNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
) {
  return ['blocks', '/blocks/{hash_or_number}', toValue(params)] as const
}

export function getBlocksHashOrNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBlocksHashOrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberNextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/next', toValue(params), keyArgs] as const
}

export function getBlocksHashOrNumberNextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['next']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberNextQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['next']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberNextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberNextQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .next.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberPreviousQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/previous', toValue(params), keyArgs] as const
}

export function getBlocksHashOrNumberPreviousQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['previous']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberPreviousQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['previous']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberPreviousQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberPreviousQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .previous.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksSlotSlotNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.slot>[0]>,
) {
  return ['blocks', '/blocks/slot/{slot_number}', toValue(params)] as const
}

export function getBlocksSlotSlotNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.slot>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks.slot>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksSlotSlotNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocks
        .slot(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.slot>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks.slot>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksSlotSlotNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksSlotSlotNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocks
          .slot(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksEpochEpochNumberSlotSlotNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.epoch>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0]>,
) {
  return [
    'blocks',
    '/blocks/epoch/{epoch_number}/slot/{slot_number}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBlocksEpochEpochNumberSlotSlotNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.epoch>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksEpochEpochNumberSlotSlotNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blocks
        .epoch(toValue(params))
        .slot(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks.epoch>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.blocks.epoch>['slot']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.blocks.epoch>['slot']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksEpochEpochNumberSlotSlotNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksEpochEpochNumberSlotSlotNumberQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blocks
          .epoch(toValue(params))
          .slot(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberTxsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/txs', toValue(params), keyArgs] as const
}

export function getBlocksHashOrNumberTxsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberTxsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberTxsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberTxsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .txs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberTxsCborQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/txs/cbor', toValue(params), keyArgs] as const
}

export function getBlocksHashOrNumberTxsCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['txs']['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberTxsCborQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .txs.cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['txs']['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberTxsCborQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberTxsCborQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .txs.cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlocksHashOrNumberAddressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blocks', '/blocks/{hash_or_number}/addresses', toValue(params), keyArgs] as const
}

export function getBlocksHashOrNumberAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.blocks>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlocksHashOrNumberAddressesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blocks(toValue(params))
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blocks>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlocksHashOrNumberAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlocksHashOrNumberAddressesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blocks(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesisQueryKey() {
  return ['genesis', '/genesis'] as const
}

export function getGenesisQueryOptions(options?: Parameters<typeof client.genesis.get>[0]) {
  return {
    queryKey: getGenesisQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genesis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenesis<
  TData = Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genesis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genesis.get>>, { error: null }>['data'],
          ReturnType<typeof getGenesisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenesisQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genesis.get({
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

export function getGovernanceCommitteeQueryKey() {
  return ['governance', '/governance/committee'] as const
}

export function getGovernanceCommitteeQueryOptions(
  options?: Parameters<typeof client.governance.committee.get>[0],
) {
  return {
    queryKey: getGovernanceCommitteeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance.committee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceCommitteeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovernanceCommitteeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance.committee.get({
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

export function getGovernanceCommitteeVotesQueryKey(
  options?: Parameters<typeof client.governance.committee.votes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/committee/votes', keyArgs] as const
}

export function getGovernanceCommitteeVotesQueryOptions(
  options?: Parameters<typeof client.governance.committee.votes.get>[0],
) {
  return {
    queryKey: getGovernanceCommitteeVotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance.committee.votes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.governance.committee.votes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceCommitteeVotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.committee.votes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovernanceCommitteeVotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance.committee.votes.get({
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

export function getGovernanceCommitteeCcIdVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/committee/{cc_id}/votes', toValue(params), keyArgs] as const
}

export function getGovernanceCommitteeCcIdVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.committee>['votes']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceCommitteeCcIdVotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .committee(toValue(params))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.committee>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.committee>['votes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceCommitteeCcIdVotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceCommitteeCcIdVotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .committee(toValue(params))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getGovernanceDrepsQueryOptions(
  options?: Parameters<typeof client.governance.dreps.get>[0],
) {
  return {
    queryKey: getGovernanceDrepsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance.dreps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovernanceDreps<
  TData = Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.governance.dreps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.governance.dreps.get>>, { error: null }>['data'],
          ReturnType<typeof getGovernanceDrepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.dreps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovernanceDrepsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance.dreps.get({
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

export function getGovernanceDrepsDrepIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
) {
  return ['governance', '/governance/dreps/{drep_id}', toValue(params)] as const
}

export function getGovernanceDrepsDrepIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceDrepsDrepIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .dreps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceDrepsDrepIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceDrepsDrepIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .dreps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdDelegatorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/delegators', toValue(params), keyArgs] as const
}

export function getGovernanceDrepsDrepIdDelegatorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['delegators']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceDrepsDrepIdDelegatorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .dreps(toValue(params))
        .delegators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['delegators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceDrepsDrepIdDelegatorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceDrepsDrepIdDelegatorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .dreps(toValue(params))
          .delegators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
) {
  return ['governance', '/governance/dreps/{drep_id}/metadata', toValue(params)] as const
}

export function getGovernanceDrepsDrepIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceDrepsDrepIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .dreps(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceDrepsDrepIdMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceDrepsDrepIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .dreps(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdUpdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/updates', toValue(params), keyArgs] as const
}

export function getGovernanceDrepsDrepIdUpdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['updates']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceDrepsDrepIdUpdatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .dreps(toValue(params))
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['updates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceDrepsDrepIdUpdatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceDrepsDrepIdUpdatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .dreps(toValue(params))
          .updates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceDrepsDrepIdVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['governance', '/governance/dreps/{drep_id}/votes', toValue(params), keyArgs] as const
}

export function getGovernanceDrepsDrepIdVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.dreps>['votes']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceDrepsDrepIdVotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .dreps(toValue(params))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.dreps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.dreps>['votes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceDrepsDrepIdVotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceDrepsDrepIdVotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .dreps(toValue(params))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getGovernanceProposalsQueryOptions(
  options?: Parameters<typeof client.governance.proposals.get>[0],
) {
  return {
    queryKey: getGovernanceProposalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance.proposals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.governance.proposals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.governance.proposals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.governance.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovernanceProposalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance.proposals.get({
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

export function getGovernanceProposalsTxHashCertIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
) {
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsTxHashCertIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceProposalsTxHashCertIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexParametersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
) {
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/parameters',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexParametersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGovernanceProposalsTxHashCertIndexParametersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))(toValue(params2))
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.governance.proposals>>['parameters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexParametersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsTxHashCertIndexParametersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))(toValue(params2))
          .parameters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/withdrawals',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))(toValue(params2))
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.governance.proposals>>['withdrawals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsTxHashCertIndexWithdrawalsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))(toValue(params2))
          .withdrawals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/votes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGovernanceProposalsTxHashCertIndexVotesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))(toValue(params2))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.governance.proposals>>['votes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexVotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsTxHashCertIndexVotesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))(toValue(params2))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsTxHashCertIndexMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
) {
  return [
    'governance',
    '/governance/proposals/{tx_hash}/{cert_index}/metadata',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGovernanceProposalsTxHashCertIndexMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGovernanceProposalsTxHashCertIndexMetadataQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))(toValue(params2))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.governance.proposals>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.governance.proposals>>['metadata']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsTxHashCertIndexMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsTxHashCertIndexMetadataQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))(toValue(params2))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
) {
  return ['governance', '/governance/proposals/{gov_action_id}', toValue(params)] as const
}

export function getGovernanceProposalsGovActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsGovActionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsGovActionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceProposalsGovActionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdParametersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
) {
  return [
    'governance',
    '/governance/proposals/{gov_action_id}/parameters',
    toValue(params),
  ] as const
}

export function getGovernanceProposalsGovActionIdParametersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['parameters']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsGovActionIdParametersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['parameters']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsGovActionIdParametersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceProposalsGovActionIdParametersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))
          .parameters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{gov_action_id}/withdrawals',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGovernanceProposalsGovActionIdWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsGovActionIdWithdrawalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.governance.proposals>['withdrawals']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsGovActionIdWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsGovActionIdWithdrawalsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))
          .withdrawals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'governance',
    '/governance/proposals/{gov_action_id}/votes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGovernanceProposalsGovActionIdVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['votes']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsGovActionIdVotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['votes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsGovActionIdVotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovernanceProposalsGovActionIdVotesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovernanceProposalsGovActionIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
) {
  return ['governance', '/governance/proposals/{gov_action_id}/metadata', toValue(params)] as const
}

export function getGovernanceProposalsGovActionIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.governance.proposals>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovernanceProposalsGovActionIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.governance
        .proposals(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.governance.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.governance.proposals>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovernanceProposalsGovActionIdMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovernanceProposalsGovActionIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.governance
          .proposals(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsLatestQueryKey() {
  return ['epochs', '/epochs/latest'] as const
}

export function getEpochsLatestQueryOptions(
  options?: Parameters<typeof client.epochs.latest.get>[0],
) {
  return {
    queryKey: getEpochsLatestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.epochs.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEpochsLatest<
  TData = Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.epochs.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.epochs.latest.get>>, { error: null }>['data'],
          ReturnType<typeof getEpochsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpochsLatestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.epochs.latest.get({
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

export function getEpochsLatestParametersQueryKey() {
  return ['epochs', '/epochs/latest/parameters'] as const
}

export function getEpochsLatestParametersQueryOptions(
  options?: Parameters<typeof client.epochs.latest.parameters.get>[0],
) {
  return {
    queryKey: getEpochsLatestParametersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.epochs.latest.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.epochs.latest.parameters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsLatestParametersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.epochs.latest.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpochsLatestParametersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.epochs.latest.parameters.get({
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

export function getEpochsNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
) {
  return ['epochs', '/epochs/{number}', toValue(params)] as const
}

export function getEpochsNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpochsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberNextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/next', toValue(params), keyArgs] as const
}

export function getEpochsNumberNextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberNextQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['next']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberNextQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .next.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberPreviousQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/previous', toValue(params), keyArgs] as const
}

export function getEpochsNumberPreviousQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['previous']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberPreviousQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['previous']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberPreviousQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberPreviousQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .previous.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberStakesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/stakes', toValue(params), keyArgs] as const
}

export function getEpochsNumberStakesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberStakesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .stakes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['stakes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberStakesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberStakesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .stakes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberStakesPoolIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['stakes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'epochs',
    '/epochs/{number}/stakes/{pool_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEpochsNumberStakesPoolIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['stakes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberStakesPoolIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .stakes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['stakes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['stakes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberStakesPoolIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberStakesPoolIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .stakes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['epochs', '/epochs/{number}/blocks', toValue(params), keyArgs] as const
}

export function getEpochsNumberBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.epochs>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberBlocksPoolIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['blocks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'epochs',
    '/epochs/{number}/blocks/{pool_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEpochsNumberBlocksPoolIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['blocks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberBlocksPoolIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .blocks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.epochs>['blocks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.epochs>['blocks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberBlocksPoolIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberBlocksPoolIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .blocks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpochsNumberParametersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
) {
  return ['epochs', '/epochs/{number}/parameters', toValue(params)] as const
}

export function getEpochsNumberParametersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: Parameters<ReturnType<typeof client.epochs>['parameters']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpochsNumberParametersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .epochs(toValue(params))
        .parameters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.epochs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.epochs>['parameters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpochsNumberParametersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEpochsNumberParametersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .epochs(toValue(params))
          .parameters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>) {
  return ['txs', '/txs/{hash}', toValue(params)] as const
}

export function getTxsHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTxsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashUtxosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/utxos', toValue(params)] as const
}

export function getTxsHashUtxosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashUtxosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['utxos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashUtxosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashUtxosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .utxos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashStakesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/stakes', toValue(params)] as const
}

export function getTxsHashStakesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashStakesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .stakes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['stakes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashStakesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['stakes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashStakesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .stakes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashDelegationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/delegations', toValue(params)] as const
}

export function getTxsHashDelegationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashDelegationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .delegations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['delegations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashDelegationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['delegations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashDelegationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .delegations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/withdrawals', toValue(params)] as const
}

export function getTxsHashWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashWithdrawalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['withdrawals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashWithdrawalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .withdrawals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashMirsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>) {
  return ['txs', '/txs/{hash}/mirs', toValue(params)] as const
}

export function getTxsHashMirsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashMirsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .mirs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['mirs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashMirsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['mirs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashMirsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .mirs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashPoolUpdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/pool_updates', toValue(params)] as const
}

export function getTxsHashPoolUpdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashPoolUpdatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .pool_updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_updates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashPoolUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashPoolUpdatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .pool_updates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashPoolRetiresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/pool_retires', toValue(params)] as const
}

export function getTxsHashPoolRetiresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashPoolRetiresQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .pool_retires.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['pool_retires']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashPoolRetiresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['pool_retires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashPoolRetiresQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .pool_retires.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/metadata', toValue(params)] as const
}

export function getTxsHashMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashMetadataCborQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/metadata/cbor', toValue(params)] as const
}

export function getTxsHashMetadataCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['metadata']['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashMetadataCborQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .metadata.cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['metadata']['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashMetadataCborQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTxsHashMetadataCborQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .metadata.cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashRedeemersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/redeemers', toValue(params)] as const
}

export function getTxsHashRedeemersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashRedeemersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .redeemers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['redeemers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashRedeemersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['redeemers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashRedeemersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .redeemers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashRequiredSignersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
) {
  return ['txs', '/txs/{hash}/required_signers', toValue(params)] as const
}

export function getTxsHashRequiredSignersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['required_signers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashRequiredSignersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .required_signers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['required_signers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashRequiredSignersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTxsHashRequiredSignersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .required_signers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTxsHashCborQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>) {
  return ['txs', '/txs/{hash}/cbor', toValue(params)] as const
}

export function getTxsHashCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getTxsHashCborQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .txs(toValue(params))
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.txs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.txs>['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTxsHashCborQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.txs>['cbor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTxsHashCborQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .txs(toValue(params))
          .cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tx.submit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tx.submit.post>[0]
            options?: Parameters<typeof client.tx.submit.post>[1]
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

export function getAccountsStakeAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{stake_address}', toValue(params)] as const
}

export function getAccountsStakeAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsStakeAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressRewardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/rewards', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressRewardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['rewards']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressRewardsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .rewards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['rewards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressRewardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressRewardsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .rewards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/history', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressDelegationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/delegations', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressDelegationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['delegations']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressDelegationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .delegations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['delegations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressDelegationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressDelegationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .delegations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressRegistrationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/registrations', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressRegistrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['registrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressRegistrationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .registrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['registrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressRegistrationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressRegistrationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .registrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/withdrawals', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['withdrawals']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressWithdrawalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['withdrawals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressWithdrawalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .withdrawals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressMirsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/mirs', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressMirsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['mirs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressMirsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .mirs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['mirs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressMirsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressMirsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .mirs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/addresses', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressAddressesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressAddressesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{stake_address}/addresses/assets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountsStakeAddressAddressesAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressAddressesAssetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .addresses.assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressAddressesAssetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountsStakeAddressAddressesAssetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .addresses.assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressAddressesTotalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{stake_address}/addresses/total', toValue(params)] as const
}

export function getAccountsStakeAddressAddressesTotalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['addresses']['total']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressAddressesTotalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .addresses.total.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['addresses']['total']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressAddressesTotalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressAddressesTotalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .addresses.total.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressUtxosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/utxos', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressUtxosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['utxos']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressUtxosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['utxos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressUtxosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressUtxosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .utxos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountsStakeAddressTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{stake_address}/transactions', toValue(params), keyArgs] as const
}

export function getAccountsStakeAddressTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsStakeAddressTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsStakeAddressTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsStakeAddressTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMempoolQueryKey(options?: Parameters<typeof client.mempool.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mempool', '/mempool', keyArgs] as const
}

export function getMempoolQueryOptions(options?: Parameters<typeof client.mempool.get>[0]) {
  return {
    queryKey: getMempoolQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mempool.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMempool<
  TData = Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mempool.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mempool.get>>, { error: null }>['data'],
          ReturnType<typeof getMempoolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mempool.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMempoolQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mempool.get({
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

export function getMempoolHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mempool>[0]>,
) {
  return ['mempool', '/mempool/{hash}', toValue(params)] as const
}

export function getMempoolHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mempool>[0]>,
  options?: Parameters<ReturnType<typeof client.mempool>['get']>[0],
) {
  return {
    queryKey: computed(() => getMempoolHashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mempool(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMempoolHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mempool>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMempoolHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mempool>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMempoolHashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mempool(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMempoolAddressesAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mempool.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mempool', '/mempool/addresses/{address}', toValue(params), keyArgs] as const
}

export function getMempoolAddressesAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mempool.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.mempool.addresses>['get']>[0],
) {
  return {
    queryKey: computed(() => getMempoolAddressesAddressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mempool
        .addresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mempool.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mempool.addresses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMempoolAddressesAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMempoolAddressesAddressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mempool
          .addresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMetadataTxsLabelsQueryOptions(
  options?: Parameters<typeof client.metadata.txs.labels.get>[0],
) {
  return {
    queryKey: getMetadataTxsLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.txs.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metadata.txs.labels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataTxsLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.txs.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataTxsLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.txs.labels.get({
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

export function getMetadataTxsLabelsLabelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata/txs/labels/{label}', toValue(params), keyArgs] as const
}

export function getMetadataTxsLabelsLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataTxsLabelsLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.txs
        .labels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataTxsLabelsLabelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMetadataTxsLabelsLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.txs
          .labels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetadataTxsLabelsLabelCborQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata/txs/labels/{label}/cbor', toValue(params), keyArgs] as const
}

export function getMetadataTxsLabelsLabelCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataTxsLabelsLabelCborQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.txs
        .labels(toValue(params))
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.txs.labels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.txs.labels>['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataTxsLabelsLabelCborQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMetadataTxsLabelsLabelCborQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.txs
          .labels(toValue(params))
          .cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
) {
  return ['addresses', '/addresses/{address}', toValue(params)] as const
}

export function getAddressesAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAddressesAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressExtendedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
) {
  return ['addresses', '/addresses/{address}/extended', toValue(params)] as const
}

export function getAddressesAddressExtendedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['extended']['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressExtendedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .extended.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['extended']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressExtendedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressExtendedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .extended.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressTotalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
) {
  return ['addresses', '/addresses/{address}/total', toValue(params)] as const
}

export function getAddressesAddressTotalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['total']['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressTotalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .total.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['total']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressTotalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressTotalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .total.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressUtxosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/utxos', toValue(params), keyArgs] as const
}

export function getAddressesAddressUtxosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['utxos']['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressUtxosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['utxos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressUtxosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressUtxosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .utxos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressUtxosAssetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.addresses>['utxos']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'addresses',
    '/addresses/{address}/utxos/{asset}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAddressesAddressUtxosAssetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.addresses>['utxos']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressUtxosAssetQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .utxos(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.addresses>['utxos']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.addresses>['utxos']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressUtxosAssetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAddressesAddressUtxosAssetQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .utxos(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressTxsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/txs', toValue(params), keyArgs] as const
}

export function getAddressesAddressTxsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['txs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressTxsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['txs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressTxsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressTxsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .txs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddressesAddressTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses/{address}/transactions', toValue(params), keyArgs] as const
}

export function getAddressesAddressTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesAddressTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesAddressTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAddressesAddressTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsQueryKey(options?: Parameters<typeof client.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools', keyArgs] as const
}

export function getPoolsQueryOptions(options?: Parameters<typeof client.pools.get>[0]) {
  return {
    queryKey: getPoolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePools<
  TData = Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pools.get>>, { error: null }>['data'],
          ReturnType<typeof getPoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pools.get({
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

export function getPoolsExtendedQueryKey(
  options?: Parameters<typeof client.pools.extended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/extended', keyArgs] as const
}

export function getPoolsExtendedQueryOptions(
  options?: Parameters<typeof client.pools.extended.get>[0],
) {
  return {
    queryKey: getPoolsExtendedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pools.extended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePoolsExtended<
  TData = Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.extended.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pools.extended.get>>, { error: null }>['data'],
          ReturnType<typeof getPoolsExtendedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.extended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoolsExtendedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pools.extended.get({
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

export function getPoolsRetiredQueryKey(options?: Parameters<typeof client.pools.retired.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/retired', keyArgs] as const
}

export function getPoolsRetiredQueryOptions(
  options?: Parameters<typeof client.pools.retired.get>[0],
) {
  return {
    queryKey: getPoolsRetiredQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pools.retired.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePoolsRetired<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retired.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pools.retired.get>>, { error: null }>['data'],
          ReturnType<typeof getPoolsRetiredQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retired.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoolsRetiredQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pools.retired.get({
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

export function getPoolsRetiringQueryKey(
  options?: Parameters<typeof client.pools.retiring.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/retiring', keyArgs] as const
}

export function getPoolsRetiringQueryOptions(
  options?: Parameters<typeof client.pools.retiring.get>[0],
) {
  return {
    queryKey: getPoolsRetiringQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pools.retiring.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePoolsRetiring<
  TData = Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pools.retiring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pools.retiring.get>>, { error: null }>['data'],
          ReturnType<typeof getPoolsRetiringQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pools.retiring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPoolsRetiringQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pools.retiring.get({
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

export function getPoolsPoolIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
) {
  return ['pools', '/pools/{pool_id}', toValue(params)] as const
}

export function getPoolsPoolIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePoolsPoolId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/history', toValue(params), keyArgs] as const
}

export function getPoolsPoolIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
) {
  return ['pools', '/pools/{pool_id}/metadata', toValue(params)] as const
}

export function getPoolsPoolIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdRelaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
) {
  return ['pools', '/pools/{pool_id}/relays', toValue(params)] as const
}

export function getPoolsPoolIdRelaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdRelaysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .relays.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['relays']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdRelaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['relays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdRelaysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .relays.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdDelegatorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/delegators', toValue(params), keyArgs] as const
}

export function getPoolsPoolIdDelegatorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['delegators']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdDelegatorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .delegators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['delegators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdDelegatorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdDelegatorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .delegators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/blocks', toValue(params), keyArgs] as const
}

export function getPoolsPoolIdBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdUpdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/updates', toValue(params), keyArgs] as const
}

export function getPoolsPoolIdUpdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdUpdatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['updates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdUpdatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .updates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPoolsPoolIdVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pools', '/pools/{pool_id}/votes', toValue(params), keyArgs] as const
}

export function getPoolsPoolIdVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0],
) {
  return {
    queryKey: computed(() => getPoolsPoolIdVotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pools(toValue(params))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pools>['votes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPoolsPoolIdVotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pools>['votes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPoolsPoolIdVotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pools(toValue(params))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsQueryKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions(options?: Parameters<typeof client.assets.get>[0]) {
  return {
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assets.get({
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

export function getAssetsAssetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{asset}', toValue(params)] as const
}

export function getAssetsAssetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/history', toValue(params), keyArgs] as const
}

export function getAssetsAssetHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetTxsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/txs', toValue(params), keyArgs] as const
}

export function getAssetsAssetTxsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetTxsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .txs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['txs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetTxsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['txs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetTxsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .txs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/transactions', toValue(params), keyArgs] as const
}

export function getAssetsAssetTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetAddressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/addresses', toValue(params), keyArgs] as const
}

export function getAssetsAssetAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['addresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetAddressesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .addresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetAddressesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetAddressesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsAssetUtxosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{asset}/utxos', toValue(params), keyArgs] as const
}

export function getAssetsAssetUtxosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsAssetUtxosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['utxos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsAssetUtxosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['utxos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsAssetUtxosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .utxos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsPolicyPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets.policy>[0]>,
  options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/policy/{policy_id}', toValue(params), keyArgs] as const
}

export function getAssetsPolicyPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets.policy>[0]>,
  options?: Parameters<ReturnType<typeof client.assets.policy>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsPolicyPolicyIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assets
        .policy(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets.policy>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.policy>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsPolicyPolicyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAssetsPolicyPolicyIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assets
          .policy(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsQueryKey(options?: Parameters<typeof client.scripts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts', keyArgs] as const
}

export function getScriptsQueryOptions(options?: Parameters<typeof client.scripts.get>[0]) {
  return {
    queryKey: getScriptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
          ReturnType<typeof getScriptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScriptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scripts.get({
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

export function getScriptsScriptHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
) {
  return ['scripts', '/scripts/{script_hash}', toValue(params)] as const
}

export function getScriptsScriptHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptHashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScriptsScriptHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptHashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsScriptHashJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
) {
  return ['scripts', '/scripts/{script_hash}/json', toValue(params)] as const
}

export function getScriptsScriptHashJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['json']['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptHashJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .json.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptHashJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptHashJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .json.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsScriptHashCborQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
) {
  return ['scripts', '/scripts/{script_hash}/cbor', toValue(params)] as const
}

export function getScriptsScriptHashCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptHashCborQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptHashCborQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptHashCborQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsScriptHashRedeemersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/{script_hash}/redeemers', toValue(params), keyArgs] as const
}

export function getScriptsScriptHashRedeemersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['redeemers']['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptHashRedeemersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .redeemers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['redeemers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptHashRedeemersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptHashRedeemersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .redeemers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsScriptHashUtxosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/{script_hash}/utxos', toValue(params), keyArgs] as const
}

export function getScriptsScriptHashUtxosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['utxos']['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptHashUtxosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .utxos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['utxos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptHashUtxosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptHashUtxosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .utxos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsDatumDatumHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
) {
  return ['scripts', '/scripts/datum/{datum_hash}', toValue(params)] as const
}

export function getScriptsDatumDatumHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts.datum>['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsDatumDatumHashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scripts
        .datum(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsDatumDatumHashQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsDatumDatumHashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scripts
          .datum(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScriptsDatumDatumHashCborQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
) {
  return ['scripts', '/scripts/datum/{datum_hash}/cbor', toValue(params)] as const
}

export function getScriptsDatumDatumHashCborQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts.datum>['cbor']['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsDatumDatumHashCborQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scripts
        .datum(toValue(params))
        .cbor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scripts.datum>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts.datum>['cbor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsDatumDatumHashCborQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScriptsDatumDatumHashCborQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scripts
          .datum(toValue(params))
          .cbor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUtilsAddressesXpubXpubRoleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.utils.addresses.xpub>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0]
  >,
) {
  return [
    'utils',
    '/utils/addresses/xpub/{xpub}/{role}/{index}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUtilsAddressesXpubXpubRoleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.utils.addresses.xpub>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUtilsAddressesXpubXpubRoleIndexQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.utils.addresses
        .xpub(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.utils.addresses.xpub>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.utils.addresses.xpub>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.utils.addresses.xpub>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUtilsAddressesXpubXpubRoleIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUtilsAddressesXpubXpubRoleIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.utils.addresses
          .xpub(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipfs.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipfs.add.post>[0]
            options?: Parameters<typeof client.ipfs.add.post>[1]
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

export function getIpfsGatewayIPFSPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.gateway>[0]>,
) {
  return ['ipfs', '/ipfs/gateway/{IPFS_path}', toValue(params)] as const
}

export function getIpfsGatewayIPFSPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.gateway>[0]>,
  options?: Parameters<ReturnType<typeof client.ipfs.gateway>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpfsGatewayIPFSPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipfs
        .gateway(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.gateway>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.gateway>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpfsGatewayIPFSPathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpfsGatewayIPFSPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipfs
          .gateway(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.add>[0]>) {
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
      const { data, error } = await client.ipfs.pin.add(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.add>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpfsPinListQueryOptions(
  options?: Parameters<typeof client.ipfs.pin.list.get>[0],
) {
  return {
    queryKey: getIpfsPinListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipfs.pin.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpfsPinList<
  TData = Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipfs.pin.list.get>>, { error: null }>['data'],
          ReturnType<typeof getIpfsPinListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipfs.pin.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpfsPinListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipfs.pin.list.get({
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

export function getIpfsPinListIPFSPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.list>[0]>,
) {
  return ['ipfs', '/ipfs/pin/list/{IPFS_path}', toValue(params)] as const
}

export function getIpfsPinListIPFSPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.list>[0]>,
  options?: Parameters<ReturnType<typeof client.ipfs.pin.list>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpfsPinListIPFSPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipfs.pin
        .list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ipfs.pin.list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpfsPinListIPFSPathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIpfsPinListIPFSPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipfs.pin
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.remove>[0]>) {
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
      const { data, error } = await client.ipfs.pin.remove(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipfs.pin.remove>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMetricsQueryOptions(options?: Parameters<typeof client.metrics.get>[0]) {
  return {
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.get({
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

export function getMetricsEndpointsQueryKey() {
  return ['metrics', '/metrics/endpoints'] as const
}

export function getMetricsEndpointsQueryOptions(
  options?: Parameters<typeof client.metrics.endpoints.get>[0],
) {
  return {
    queryKey: getMetricsEndpointsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.endpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsEndpointsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.endpoints.get({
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

export function getNetworkQueryKey() {
  return ['network', '/network'] as const
}

export function getNetworkQueryOptions(options?: Parameters<typeof client.network.get>[0]) {
  return {
    queryKey: getNetworkQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.get({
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

export function getNetworkErasQueryKey() {
  return ['network', '/network/eras'] as const
}

export function getNetworkErasQueryOptions(
  options?: Parameters<typeof client.network.eras.get>[0],
) {
  return {
    queryKey: getNetworkErasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.network.eras.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworkEras<
  TData = Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.eras.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.network.eras.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworkErasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.eras.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworkErasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.network.eras.get({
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
