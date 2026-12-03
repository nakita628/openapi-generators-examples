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

export function getInsKey() {
  return ['ins'] as const
}

export function getNtp1Key() {
  return ['ntp1'] as const
}

export function getTestnetKey() {
  return ['testnet'] as const
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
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
  const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInsAddrAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}', toValue(params)] as const
}

export function getInsAddrAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsAddrAddressBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}/balance', toValue(params)] as const
}

export function getInsAddrAddressBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddressBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .balance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsAddrAddressTotalReceivedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}/totalReceived', toValue(params)] as const
}

export function getInsAddrAddressTotalReceivedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressTotalReceivedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .totalReceived.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddressTotalReceived<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressTotalReceivedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressTotalReceivedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .totalReceived.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsAddrAddressTotalSentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}/totalSent', toValue(params)] as const
}

export function getInsAddrAddressTotalSentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressTotalSentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .totalSent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddressTotalSent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressTotalSentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressTotalSentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .totalSent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsAddrAddressUnconfirmedBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}/unconfirmedBalance', toValue(params)] as const
}

export function getInsAddrAddressUnconfirmedBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressUnconfirmedBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .unconfirmedBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddressUnconfirmedBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressUnconfirmedBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressUnconfirmedBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .unconfirmedBalance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsAddrAddressUtxoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
) {
  return ['ins', '/ins/addr/{address}/utxo', toValue(params)] as const
}

export function getInsAddrAddressUtxoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsAddrAddressUtxoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .addr(toValue(params))
        .utxo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsAddrAddressUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsAddrAddressUtxoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsAddrAddressUtxoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .addr(toValue(params))
          .utxo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsBlockIndexBlockindexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ins)['block-index']>[0]>,
) {
  return ['ins', '/ins/block-index/{blockindex}', toValue(params)] as const
}

export function getInsBlockIndexBlockindexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ins)['block-index']>[0]>,
  options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsBlockIndexBlockindexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins['block-index'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsBlockIndexBlockindex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ins)['block-index']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsBlockIndexBlockindexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsBlockIndexBlockindexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins['block-index'](toValue(params)).get({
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

export function getInsBlockBlockhashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.block>[0]>,
) {
  return ['ins', '/ins/block/{blockhash}', toValue(params)] as const
}

export function getInsBlockBlockhashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.block>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsBlockBlockhashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .block(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsBlockBlockhash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.block>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsBlockBlockhashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsBlockBlockhashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .block(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsRawtxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.rawtx>[0]>,
) {
  return ['ins', '/ins/rawtx/{txid}', toValue(params)] as const
}

export function getInsRawtxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.rawtx>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsRawtxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .rawtx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.rawtx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsRawtxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsRawtxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .rawtx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsStatusQueryKey(options?: Parameters<typeof client.ins.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/status', keyArgs] as const
}

export function getInsStatusQueryOptions(options?: Parameters<typeof client.ins.status.get>[0]) {
  return {
    queryKey: getInsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
          ReturnType<typeof getInsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins.status.get({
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

export function getInsSyncQueryKey() {
  return ['ins', '/ins/sync'] as const
}

export function getInsSyncQueryOptions(options?: Parameters<typeof client.ins.sync.get>[0]) {
  return {
    queryKey: getInsSyncQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
          ReturnType<typeof getInsSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsSyncQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins.sync.get({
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

export function getPostInsTxSendMutationKey() {
  return ['ins', '/ins/tx/send', 'POST'] as const
}

export function getPostInsTxSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.tx.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ins.tx.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ins.tx.send.post>[0]
      options?: Parameters<typeof client.ins.tx.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsTxSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ins.tx.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsTxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.ins.tx.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ins.tx.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ins.tx.send.post>[0]
            options?: Parameters<typeof client.ins.tx.send.post>[1]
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
  const mutationDefaults = getPostInsTxSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInsTxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.tx>[0]>,
) {
  return ['ins', '/ins/tx/{txid}', toValue(params)] as const
}

export function getInsTxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.tx>[0]>,
  options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsTxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins
        .tx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsTxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ins.tx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsTxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsTxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins
          .tx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsTxsQueryKey(options?: Parameters<typeof client.ins.txs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/txs', keyArgs] as const
}

export function getInsTxsQueryOptions(options?: Parameters<typeof client.ins.txs.get>[0]) {
  return {
    queryKey: getInsTxsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ins.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
          ReturnType<typeof getInsTxsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsTxsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ins.txs.get({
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

export function getNtp1AddressinfoAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.addressinfo>[0]>,
) {
  return ['ntp1', '/ntp1/addressinfo/{address}', toValue(params)] as const
}

export function getNtp1AddressinfoAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.addressinfo>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1AddressinfoAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .addressinfo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1AddressinfoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.addressinfo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1AddressinfoAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNtp1AddressinfoAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .addressinfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNtp1BroadcastMutationKey() {
  return ['ntp1', '/ntp1/broadcast', 'POST'] as const
}

export function getPostNtp1BroadcastMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntp1.broadcast.post>[0]
      options?: Parameters<typeof client.ntp1.broadcast.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtp1BroadcastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntp1.broadcast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNtp1Broadcast<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ntp1.broadcast.post>[0]
            options?: Parameters<typeof client.ntp1.broadcast.post>[1]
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
  const mutationDefaults = getPostNtp1BroadcastMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNtp1BurntokenMutationKey() {
  return ['ntp1', '/ntp1/burntoken', 'POST'] as const
}

export function getPostNtp1BurntokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntp1.burntoken.post>[0]
      options?: Parameters<typeof client.ntp1.burntoken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtp1BurntokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntp1.burntoken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNtp1Burntoken<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ntp1.burntoken.post>[0]
            options?: Parameters<typeof client.ntp1.burntoken.post>[1]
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
  const mutationDefaults = getPostNtp1BurntokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNtp1IssueMutationKey() {
  return ['ntp1', '/ntp1/issue', 'POST'] as const
}

export function getPostNtp1IssueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntp1.issue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntp1.issue.post>[0]
      options?: Parameters<typeof client.ntp1.issue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtp1IssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntp1.issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNtp1Issue<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ntp1.issue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ntp1.issue.post>[0]
            options?: Parameters<typeof client.ntp1.issue.post>[1]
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
  const mutationDefaults = getPostNtp1IssueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNtp1SendtokenMutationKey() {
  return ['ntp1', '/ntp1/sendtoken', 'POST'] as const
}

export function getPostNtp1SendtokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ntp1.sendtoken.post>[0]
      options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNtp1SendtokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ntp1.sendtoken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNtp1Sendtoken<
  TError = Exclude<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ntp1.sendtoken.post>[0]
            options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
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
  const mutationDefaults = getPostNtp1SendtokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNtp1StakeholdersTokenidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.stakeholders>[0]>,
) {
  return ['ntp1', '/ntp1/stakeholders/{tokenid}', toValue(params)] as const
}

export function getNtp1StakeholdersTokenidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.stakeholders>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1StakeholdersTokenidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .stakeholders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1StakeholdersTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.stakeholders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1StakeholdersTokenidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNtp1StakeholdersTokenidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .stakeholders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNtp1TokenidTokensymbolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenid>[0]>,
) {
  return ['ntp1', '/ntp1/tokenid/{tokensymbol}', toValue(params)] as const
}

export function getNtp1TokenidTokensymbolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenid>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1TokenidTokensymbolQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .tokenid(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1TokenidTokensymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenid>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1TokenidTokensymbolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNtp1TokenidTokensymbolQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .tokenid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNtp1TokenmetadataTokenidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ntp1', '/ntp1/tokenmetadata/{tokenid}', toValue(params), keyArgs] as const
}

export function getNtp1TokenmetadataTokenidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1TokenmetadataTokenidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .tokenmetadata(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1TokenmetadataTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1TokenmetadataTokenidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNtp1TokenmetadataTokenidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .tokenmetadata(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNtp1TokenmetadataTokenidUtxoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ntp1',
    '/ntp1/tokenmetadata/{tokenid}/{utxo}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNtp1TokenmetadataTokenidUtxoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .tokenmetadata(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1TokenmetadataTokenidUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1TokenmetadataTokenidUtxoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .tokenmetadata(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNtp1TransactioninfoTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.transactioninfo>[0]>,
) {
  return ['ntp1', '/ntp1/transactioninfo/{txid}', toValue(params)] as const
}

export function getNtp1TransactioninfoTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.transactioninfo>[0]>,
  options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0],
) {
  return {
    queryKey: computed(() => getNtp1TransactioninfoTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ntp1
        .transactioninfo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNtp1TransactioninfoTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ntp1.transactioninfo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNtp1TransactioninfoTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNtp1TransactioninfoTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ntp1
          .transactioninfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetFaucetQueryKey(options: Parameters<typeof client.testnet.faucet.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/faucet', keyArgs] as const
}

export function getTestnetFaucetQueryOptions(
  options: Parameters<typeof client.testnet.faucet.get>[0],
) {
  return {
    queryKey: getTestnetFaucetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.faucet.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetFaucet<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
          ReturnType<typeof getTestnetFaucetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.testnet.faucet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTestnetFaucetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.faucet.get({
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

export function getTestnetInsAddrAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}', toValue(params)] as const
}

export function getTestnetInsAddrAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}/balance', toValue(params)] as const
}

export function getTestnetInsAddrAddressBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddressBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .balance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressTotalReceivedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalReceived', toValue(params)] as const
}

export function getTestnetInsAddrAddressTotalReceivedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressTotalReceivedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .totalReceived.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddressTotalReceived<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressTotalReceivedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressTotalReceivedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .totalReceived.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressTotalSentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalSent', toValue(params)] as const
}

export function getTestnetInsAddrAddressTotalSentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressTotalSentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .totalSent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddressTotalSent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressTotalSentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressTotalSentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .totalSent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressUnconfirmedBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}/unconfirmedBalance', toValue(params)] as const
}

export function getTestnetInsAddrAddressUnconfirmedBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressUnconfirmedBalanceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .unconfirmedBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddressUnconfirmedBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressUnconfirmedBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressUnconfirmedBalanceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .unconfirmedBalance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressUtxoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
) {
  return ['testnet', '/testnet/ins/addr/{address}/utxo', toValue(params)] as const
}

export function getTestnetInsAddrAddressUtxoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsAddrAddressUtxoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .addr(toValue(params))
        .utxo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsAddrAddressUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.addr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsAddrAddressUtxoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsAddrAddressUtxoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .addr(toValue(params))
          .utxo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsBlockIndexBlockindexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.testnet.ins)['block-index']>[0]>,
) {
  return ['testnet', '/testnet/ins/block-index/{blockindex}', toValue(params)] as const
}

export function getTestnetInsBlockIndexBlockindexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.testnet.ins)['block-index']>[0]>,
  options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsBlockIndexBlockindexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins['block-index'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsBlockIndexBlockindex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.testnet.ins)['block-index']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsBlockIndexBlockindexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsBlockIndexBlockindexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins['block-index'](toValue(params)).get({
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

export function getTestnetInsBlockBlockhashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.block>[0]>,
) {
  return ['testnet', '/testnet/ins/block/{blockhash}', toValue(params)] as const
}

export function getTestnetInsBlockBlockhashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.block>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsBlockBlockhashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .block(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsBlockBlockhash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.block>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsBlockBlockhashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsBlockBlockhashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .block(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsRawtxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.rawtx>[0]>,
) {
  return ['testnet', '/testnet/ins/rawtx/{txid}', toValue(params)] as const
}

export function getTestnetInsRawtxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.rawtx>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsRawtxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .rawtx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.rawtx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsRawtxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsRawtxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .rawtx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsStatusQueryKey(
  options?: Parameters<typeof client.testnet.ins.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ins/status', keyArgs] as const
}

export function getTestnetInsStatusQueryOptions(
  options?: Parameters<typeof client.testnet.ins.status.get>[0],
) {
  return {
    queryKey: getTestnetInsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.testnet.ins.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ins.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.testnet.ins.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTestnetInsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins.status.get({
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

export function getTestnetInsSyncQueryKey() {
  return ['testnet', '/testnet/ins/sync'] as const
}

export function getTestnetInsSyncQueryOptions(
  options?: Parameters<typeof client.testnet.ins.sync.get>[0],
) {
  return {
    queryKey: getTestnetInsSyncQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
          ReturnType<typeof getTestnetInsSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTestnetInsSyncQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins.sync.get({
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

export function getPostTestnetInsTxSendMutationKey() {
  return ['testnet', '/testnet/ins/tx/send', 'POST'] as const
}

export function getPostTestnetInsTxSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.testnet.ins.tx.send.post>[0]
      options?: Parameters<typeof client.testnet.ins.tx.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestnetInsTxSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testnet.ins.tx.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestnetInsTxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ins.tx.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testnet.ins.tx.send.post>[0]
            options?: Parameters<typeof client.testnet.ins.tx.send.post>[1]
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
  const mutationDefaults = getPostTestnetInsTxSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestnetInsTxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.tx>[0]>,
) {
  return ['testnet', '/testnet/ins/tx/{txid}', toValue(params)] as const
}

export function getTestnetInsTxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.tx>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetInsTxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins
        .tx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsTxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ins.tx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetInsTxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetInsTxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins
          .tx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetInsTxsQueryKey(
  options?: Parameters<typeof client.testnet.ins.txs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ins/txs', keyArgs] as const
}

export function getTestnetInsTxsQueryOptions(
  options?: Parameters<typeof client.testnet.ins.txs.get>[0],
) {
  return {
    queryKey: getTestnetInsTxsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ins.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
          ReturnType<typeof getTestnetInsTxsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTestnetInsTxsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ins.txs.get({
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

export function getTestnetNtp1AddressinfoAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.addressinfo>[0]>,
) {
  return ['testnet', '/testnet/ntp1/addressinfo/{address}', toValue(params)] as const
}

export function getTestnetNtp1AddressinfoAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.addressinfo>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetNtp1AddressinfoAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .addressinfo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1AddressinfoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.addressinfo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1AddressinfoAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetNtp1AddressinfoAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .addressinfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestnetNtp1BroadcastMutationKey() {
  return ['testnet', '/testnet/ntp1/broadcast', 'POST'] as const
}

export function getPostTestnetNtp1BroadcastMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.testnet.ntp1.broadcast.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.broadcast.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestnetNtp1BroadcastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testnet.ntp1.broadcast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestnetNtp1Broadcast<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ntp1.broadcast.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testnet.ntp1.broadcast.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.broadcast.post>[1]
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
  const mutationDefaults = getPostTestnetNtp1BroadcastMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestnetNtp1BurntokenMutationKey() {
  return ['testnet', '/testnet/ntp1/burntoken', 'POST'] as const
}

export function getPostTestnetNtp1BurntokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.testnet.ntp1.burntoken.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.burntoken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestnetNtp1BurntokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testnet.ntp1.burntoken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestnetNtp1Burntoken<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ntp1.burntoken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testnet.ntp1.burntoken.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.burntoken.post>[1]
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
  const mutationDefaults = getPostTestnetNtp1BurntokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestnetNtp1IssueMutationKey() {
  return ['testnet', '/testnet/ntp1/issue', 'POST'] as const
}

export function getPostTestnetNtp1IssueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.testnet.ntp1.issue.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.issue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestnetNtp1IssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testnet.ntp1.issue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestnetNtp1Issue<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ntp1.issue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testnet.ntp1.issue.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.issue.post>[1]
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
  const mutationDefaults = getPostTestnetNtp1IssueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestnetNtp1SendtokenMutationKey() {
  return ['testnet', '/testnet/ntp1/sendtoken', 'POST'] as const
}

export function getPostTestnetNtp1SendtokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.testnet.ntp1.sendtoken.post>[0]
      options?: Parameters<typeof client.testnet.ntp1.sendtoken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestnetNtp1SendtokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.testnet.ntp1.sendtoken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestnetNtp1Sendtoken<
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.testnet.ntp1.sendtoken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.testnet.ntp1.sendtoken.post>[0]
            options?: Parameters<typeof client.testnet.ntp1.sendtoken.post>[1]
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
  const mutationDefaults = getPostTestnetNtp1SendtokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestnetNtp1StakeholdersTokenidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.stakeholders>[0]>,
) {
  return ['testnet', '/testnet/ntp1/stakeholders/{tokenid}', toValue(params)] as const
}

export function getTestnetNtp1StakeholdersTokenidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.stakeholders>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetNtp1StakeholdersTokenidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .stakeholders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1StakeholdersTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.stakeholders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1StakeholdersTokenidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetNtp1StakeholdersTokenidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .stakeholders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenidTokensymbolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenid>[0]>,
) {
  return ['testnet', '/testnet/ntp1/tokenid/{tokensymbol}', toValue(params)] as const
}

export function getTestnetNtp1TokenidTokensymbolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenid>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetNtp1TokenidTokensymbolQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .tokenid(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1TokenidTokensymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenid>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1TokenidTokensymbolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetNtp1TokenidTokensymbolQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .tokenid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenmetadataTokenidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ntp1/tokenmetadata/{tokenid}', toValue(params), keyArgs] as const
}

export function getTestnetNtp1TokenmetadataTokenidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetNtp1TokenmetadataTokenidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .tokenmetadata(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1TokenmetadataTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1TokenmetadataTokenidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetNtp1TokenmetadataTokenidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .tokenmetadata(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenmetadataTokenidUtxoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'testnet',
    '/testnet/ntp1/tokenmetadata/{tokenid}/{utxo}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTestnetNtp1TokenmetadataTokenidUtxoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTestnetNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .tokenmetadata(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1TokenmetadataTokenidUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.tokenmetadata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1TokenmetadataTokenidUtxoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestnetNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .tokenmetadata(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTestnetNtp1TransactioninfoTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.transactioninfo>[0]>,
) {
  return ['testnet', '/testnet/ntp1/transactioninfo/{txid}', toValue(params)] as const
}

export function getTestnetNtp1TransactioninfoTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.transactioninfo>[0]>,
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestnetNtp1TransactioninfoTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.testnet.ntp1
        .transactioninfo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestnetNtp1TransactioninfoTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.testnet.ntp1.transactioninfo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestnetNtp1TransactioninfoTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTestnetNtp1TransactioninfoTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.testnet.ntp1
          .transactioninfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
