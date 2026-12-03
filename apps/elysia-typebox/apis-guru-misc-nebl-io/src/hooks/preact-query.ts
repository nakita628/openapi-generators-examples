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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
        TError,
        { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
        TOnMutateResult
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

export function getInsAddrAddressQueryKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}', params] as const
}

export function getInsAddrAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressQueryKey>
  >({
    queryKey: getInsAddrAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsAddrAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsAddrAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsAddrAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsAddrAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsAddrAddressBalanceQueryKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/balance', params] as const
}

export function getInsAddrAddressBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressBalanceQueryKey>
  >({
    queryKey: getInsAddrAddressBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressBalanceQueryKey>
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
      ...getInsAddrAddressBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsAddrAddressBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['balance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['balance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsAddrAddressBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsAddrAddressTotalReceivedQueryKey(
  params: Parameters<typeof client.ins.addr>[0],
) {
  return ['ins', '/ins/addr/{address}/totalReceived', params] as const
}

export function getInsAddrAddressTotalReceivedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressTotalReceivedQueryKey>
  >({
    queryKey: getInsAddrAddressTotalReceivedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .totalReceived.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressTotalReceivedQueryKey>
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
      ...getInsAddrAddressTotalReceivedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsAddrAddressTotalReceived<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalReceived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressTotalReceivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalReceived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsAddrAddressTotalReceivedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsAddrAddressTotalSentQueryKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/totalSent', params] as const
}

export function getInsAddrAddressTotalSentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressTotalSentQueryKey>
  >({
    queryKey: getInsAddrAddressTotalSentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .totalSent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressTotalSentQueryKey>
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
      ...getInsAddrAddressTotalSentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsAddrAddressTotalSent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['totalSent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressTotalSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['totalSent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsAddrAddressTotalSentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsAddrAddressUnconfirmedBalanceQueryKey(
  params: Parameters<typeof client.ins.addr>[0],
) {
  return ['ins', '/ins/addr/{address}/unconfirmedBalance', params] as const
}

export function getInsAddrAddressUnconfirmedBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressUnconfirmedBalanceQueryKey>
  >({
    queryKey: getInsAddrAddressUnconfirmedBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .unconfirmedBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressUnconfirmedBalanceQueryKey>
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
      ...getInsAddrAddressUnconfirmedBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsAddrAddressUnconfirmedBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressUnconfirmedBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['unconfirmedBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsAddrAddressUnconfirmedBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsAddrAddressUtxoQueryKey(params: Parameters<typeof client.ins.addr>[0]) {
  return ['ins', '/ins/addr/{address}/utxo', params] as const
}

export function getInsAddrAddressUtxoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsAddrAddressUtxoQueryKey>
  >({
    queryKey: getInsAddrAddressUtxoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .addr(params)
        .utxo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressUtxoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsAddrAddressUtxoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsAddrAddressUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.addr>['utxo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsAddrAddressUtxoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.addr>['utxo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsAddrAddressUtxoQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsBlockIndexBlockindexQueryKey(
  params: Parameters<(typeof client.ins)['block-index']>[0],
) {
  return ['ins', '/ins/block-index/{blockindex}', params] as const
}

export function getInsBlockIndexBlockindexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ins)['block-index']>[0],
  options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsBlockIndexBlockindexQueryKey>
  >({
    queryKey: getInsBlockIndexBlockindexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins['block-index'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.ins)['block-index']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsBlockIndexBlockindexQueryKey>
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
      ...getInsBlockIndexBlockindexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsBlockIndexBlockindex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ins)['block-index']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ins)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsBlockIndexBlockindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.ins)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsBlockIndexBlockindexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsBlockBlockhashQueryKey(params: Parameters<typeof client.ins.block>[0]) {
  return ['ins', '/ins/block/{blockhash}', params] as const
}

export function getInsBlockBlockhashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.block>[0],
  options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsBlockBlockhashQueryKey>
  >({
    queryKey: getInsBlockBlockhashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .block(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsBlockBlockhash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.block>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsBlockBlockhashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsBlockBlockhashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsBlockBlockhash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.block>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsBlockBlockhashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsBlockBlockhashQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsRawtxTxidQueryKey(params: Parameters<typeof client.ins.rawtx>[0]) {
  return ['ins', '/ins/rawtx/{txid}', params] as const
}

export function getInsRawtxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.rawtx>[0],
  options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsRawtxTxidQueryKey>
  >({
    queryKey: getInsRawtxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .rawtx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.rawtx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsRawtxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsRawtxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.rawtx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsRawtxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsRawtxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsStatusQueryKey(options?: Parameters<typeof client.ins.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/status', keyArgs] as const
}

export function getInsStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(options?: Parameters<typeof client.ins.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsStatusQueryKey>
  >({
    queryKey: getInsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsStatus<
  TData = Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsSyncQueryKey() {
  return ['ins', '/ins/sync'] as const
}

export function getInsSyncQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(options?: Parameters<typeof client.ins.sync.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsSyncQueryKey>
  >({
    queryKey: getInsSyncQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ins.tx.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ins.tx.send.post>[0]
          options?: Parameters<typeof client.ins.tx.send.post>[1]
        },
        TOnMutateResult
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

export function getInsTxTxidQueryKey(params: Parameters<typeof client.ins.tx>[0]) {
  return ['ins', '/ins/tx/{txid}', params] as const
}

export function getInsTxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.tx>[0],
  options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsTxTxidQueryKey>
  >({
    queryKey: getInsTxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins
        .tx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsTxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.tx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsTxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsTxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsTxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ins.tx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ins.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsTxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsTxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInsTxsQueryKey(options?: Parameters<typeof client.ins.txs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ins', '/ins/txs', keyArgs] as const
}

export function getInsTxsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(options?: Parameters<typeof client.ins.txs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsTxsQueryKey>
  >({
    queryKey: getInsTxsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ins.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ins.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInsTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNtp1AddressinfoAddressQueryKey(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
) {
  return ['ntp1', '/ntp1/addressinfo/{address}', params] as const
}

export function getNtp1AddressinfoAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1AddressinfoAddressQueryKey>
  >({
    queryKey: getNtp1AddressinfoAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .addressinfo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.addressinfo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1AddressinfoAddressQueryKey>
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
      ...getNtp1AddressinfoAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1AddressinfoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.addressinfo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.addressinfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1AddressinfoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.addressinfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1AddressinfoAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ntp1.broadcast.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ntp1.broadcast.post>[0]
          options?: Parameters<typeof client.ntp1.broadcast.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ntp1.burntoken.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ntp1.burntoken.post>[0]
          options?: Parameters<typeof client.ntp1.burntoken.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ntp1.issue.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ntp1.issue.post>[0]
          options?: Parameters<typeof client.ntp1.issue.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ntp1.sendtoken.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ntp1.sendtoken.post>[0]
          options?: Parameters<typeof client.ntp1.sendtoken.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.ntp1.stakeholders>[0],
) {
  return ['ntp1', '/ntp1/stakeholders/{tokenid}', params] as const
}

export function getNtp1StakeholdersTokenidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.stakeholders>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1StakeholdersTokenidQueryKey>
  >({
    queryKey: getNtp1StakeholdersTokenidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .stakeholders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.stakeholders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1StakeholdersTokenidQueryKey>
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
      ...getNtp1StakeholdersTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1StakeholdersTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.stakeholders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.stakeholders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1StakeholdersTokenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.stakeholders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1StakeholdersTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNtp1TokenidTokensymbolQueryKey(
  params: Parameters<typeof client.ntp1.tokenid>[0],
) {
  return ['ntp1', '/ntp1/tokenid/{tokensymbol}', params] as const
}

export function getNtp1TokenidTokensymbolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenid>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1TokenidTokensymbolQueryKey>
  >({
    queryKey: getNtp1TokenidTokensymbolQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .tokenid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.tokenid>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenidTokensymbolQueryKey>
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
      ...getNtp1TokenidTokensymbolQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1TokenidTokensymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenid>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenidTokensymbolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.tokenid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1TokenidTokensymbolQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNtp1TokenmetadataTokenidQueryKey(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ntp1', '/ntp1/tokenmetadata/{tokenid}', params, keyArgs] as const
}

export function getNtp1TokenmetadataTokenidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1TokenmetadataTokenidQueryKey>
  >({
    queryKey: getNtp1TokenmetadataTokenidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .tokenmetadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenmetadataTokenidQueryKey>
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
      ...getNtp1TokenmetadataTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1TokenmetadataTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenmetadataTokenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1TokenmetadataTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNtp1TokenmetadataTokenidUtxoQueryKey(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ntp1', '/ntp1/tokenmetadata/{tokenid}/{utxo}', params, params2, keyArgs] as const
}

export function getNtp1TokenmetadataTokenidUtxoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1TokenmetadataTokenidUtxoQueryKey>
  >({
    queryKey: getNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .tokenmetadata(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenmetadataTokenidUtxoQueryKey>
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
      ...getNtp1TokenmetadataTokenidUtxoQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1TokenmetadataTokenidUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.ntp1.tokenmetadata>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TokenmetadataTokenidUtxoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ntp1.tokenmetadata>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1TokenmetadataTokenidUtxoQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNtp1TransactioninfoTxidQueryKey(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
) {
  return ['ntp1', '/ntp1/transactioninfo/{txid}', params] as const
}

export function getNtp1TransactioninfoTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
  options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNtp1TransactioninfoTxidQueryKey>
  >({
    queryKey: getNtp1TransactioninfoTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ntp1
        .transactioninfo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TransactioninfoTxidQueryKey>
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
      ...getNtp1TransactioninfoTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNtp1TransactioninfoTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ntp1.transactioninfo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ntp1.transactioninfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNtp1TransactioninfoTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ntp1.transactioninfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNtp1TransactioninfoTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetFaucetQueryKey(options: Parameters<typeof client.testnet.faucet.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/faucet', keyArgs] as const
}

export function getTestnetFaucetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(options: Parameters<typeof client.testnet.faucet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetFaucetQueryKey>
  >({
    queryKey: getTestnetFaucetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.faucet.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTestnetFaucet<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetFaucetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.testnet.faucet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTestnetFaucetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTestnetFaucet<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.faucet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.faucet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetFaucetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.testnet.faucet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTestnetFaucetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTestnetInsAddrAddressQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}', params] as const
}

export function getTestnetInsAddrAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressQueryKey>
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
      ...getTestnetInsAddrAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressBalanceQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/balance', params] as const
}

export function getTestnetInsAddrAddressBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressBalanceQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .balance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressBalanceQueryKey>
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
      ...getTestnetInsAddrAddressBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddressBalance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['balance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressBalanceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressTotalReceivedQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalReceived', params] as const
}

export function getTestnetInsAddrAddressTotalReceivedQueryOptions<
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressTotalReceivedQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressTotalReceivedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .totalReceived.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressTotalReceivedQueryKey>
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
      ...getTestnetInsAddrAddressTotalReceivedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddressTotalReceived<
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressTotalReceivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalReceived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressTotalReceivedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressTotalSentQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/totalSent', params] as const
}

export function getTestnetInsAddrAddressTotalSentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressTotalSentQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressTotalSentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .totalSent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressTotalSentQueryKey>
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
      ...getTestnetInsAddrAddressTotalSentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddressTotalSent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressTotalSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['totalSent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressTotalSentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressUnconfirmedBalanceQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/unconfirmedBalance', params] as const
}

export function getTestnetInsAddrAddressUnconfirmedBalanceQueryOptions<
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressUnconfirmedBalanceQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressUnconfirmedBalanceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .unconfirmedBalance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressUnconfirmedBalanceQueryKey>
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
      ...getTestnetInsAddrAddressUnconfirmedBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddressUnconfirmedBalance<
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressUnconfirmedBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['unconfirmedBalance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressUnconfirmedBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsAddrAddressUtxoQueryKey(
  params: Parameters<typeof client.testnet.ins.addr>[0],
) {
  return ['testnet', '/testnet/ins/addr/{address}/utxo', params] as const
}

export function getTestnetInsAddrAddressUtxoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsAddrAddressUtxoQueryKey>
  >({
    queryKey: getTestnetInsAddrAddressUtxoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .addr(params)
        .utxo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressUtxoQueryKey>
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
      ...getTestnetInsAddrAddressUtxoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsAddrAddressUtxo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.addr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsAddrAddressUtxoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.addr>['utxo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsAddrAddressUtxoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsBlockIndexBlockindexQueryKey(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
) {
  return ['testnet', '/testnet/ins/block-index/{blockindex}', params] as const
}

export function getTestnetInsBlockIndexBlockindexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
  options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsBlockIndexBlockindexQueryKey>
  >({
    queryKey: getTestnetInsBlockIndexBlockindexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins['block-index'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsBlockIndexBlockindexQueryKey>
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
      ...getTestnetInsBlockIndexBlockindexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsBlockIndexBlockindex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.testnet.ins)['block-index']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsBlockIndexBlockindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.testnet.ins)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsBlockIndexBlockindexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsBlockBlockhashQueryKey(
  params: Parameters<typeof client.testnet.ins.block>[0],
) {
  return ['testnet', '/testnet/ins/block/{blockhash}', params] as const
}

export function getTestnetInsBlockBlockhashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.block>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsBlockBlockhashQueryKey>
  >({
    queryKey: getTestnetInsBlockBlockhashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .block(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.block>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsBlockBlockhashQueryKey>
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
      ...getTestnetInsBlockBlockhashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsBlockBlockhash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.block>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsBlockBlockhashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsBlockBlockhashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetInsRawtxTxidQueryKey(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
) {
  return ['testnet', '/testnet/ins/rawtx/{txid}', params] as const
}

export function getTestnetInsRawtxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsRawtxTxidQueryKey>
  >({
    queryKey: getTestnetInsRawtxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .rawtx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsRawtxTxidQueryKey>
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
      ...getTestnetInsRawtxTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetInsRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.rawtx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsRawtxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetInsRawtxTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getTestnetInsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.testnet.ins.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.status.get>>['error'], null>,
>(options?: Parameters<typeof client.testnet.ins.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsStatusQueryKey>
  >({
    queryKey: getTestnetInsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestnetInsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTestnetInsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.testnet.ins.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestnetInsStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTestnetInsSyncQueryKey() {
  return ['testnet', '/testnet/ins/sync'] as const
}

export function getTestnetInsSyncQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(options?: Parameters<typeof client.testnet.ins.sync.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsSyncQueryKey>
  >({
    queryKey: getTestnetInsSyncQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTestnetInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestnetInsSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTestnetInsSync<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.sync.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestnetInsSyncQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getTestnetInsTxTxidQueryKey(params: Parameters<typeof client.testnet.ins.tx>[0]) {
  return ['testnet', '/testnet/ins/tx/{txid}', params] as const
}

export function getTestnetInsTxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.tx>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsTxTxidQueryKey>
  >({
    queryKey: getTestnetInsTxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins
        .tx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ins.tx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsTxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestnetInsTxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTestnetInsTxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ins.tx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ins.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsTxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ins.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestnetInsTxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTestnetInsTxsQueryKey(
  options?: Parameters<typeof client.testnet.ins.txs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ins/txs', keyArgs] as const
}

export function getTestnetInsTxsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(options?: Parameters<typeof client.testnet.ins.txs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetInsTxsQueryKey>
  >({
    queryKey: getTestnetInsTxsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ins.txs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTestnetInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTestnetInsTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTestnetInsTxs<
  TData = Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.testnet.ins.txs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetInsTxsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.testnet.ins.txs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTestnetInsTxsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTestnetNtp1AddressinfoAddressQueryKey(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
) {
  return ['testnet', '/testnet/ntp1/addressinfo/{address}', params] as const
}

export function getTestnetNtp1AddressinfoAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1AddressinfoAddressQueryKey>
  >({
    queryKey: getTestnetNtp1AddressinfoAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .addressinfo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1AddressinfoAddressQueryKey>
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
      ...getTestnetNtp1AddressinfoAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1AddressinfoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.addressinfo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1AddressinfoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.addressinfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1AddressinfoAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
) {
  return ['testnet', '/testnet/ntp1/stakeholders/{tokenid}', params] as const
}

export function getTestnetNtp1StakeholdersTokenidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1StakeholdersTokenidQueryKey>
  >({
    queryKey: getTestnetNtp1StakeholdersTokenidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .stakeholders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1StakeholdersTokenidQueryKey>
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
      ...getTestnetNtp1StakeholdersTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1StakeholdersTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.stakeholders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1StakeholdersTokenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.stakeholders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1StakeholdersTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenidTokensymbolQueryKey(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
) {
  return ['testnet', '/testnet/ntp1/tokenid/{tokensymbol}', params] as const
}

export function getTestnetNtp1TokenidTokensymbolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1TokenidTokensymbolQueryKey>
  >({
    queryKey: getTestnetNtp1TokenidTokensymbolQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .tokenid(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenidTokensymbolQueryKey>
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
      ...getTestnetNtp1TokenidTokensymbolQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1TokenidTokensymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenid>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenidTokensymbolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenid>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1TokenidTokensymbolQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenmetadataTokenidQueryKey(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['testnet', '/testnet/ntp1/tokenmetadata/{tokenid}', params, keyArgs] as const
}

export function getTestnetNtp1TokenmetadataTokenidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1TokenmetadataTokenidQueryKey>
  >({
    queryKey: getTestnetNtp1TokenmetadataTokenidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .tokenmetadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenmetadataTokenidQueryKey>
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
      ...getTestnetNtp1TokenmetadataTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1TokenmetadataTokenid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenmetadataTokenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1TokenmetadataTokenidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetNtp1TokenmetadataTokenidUtxoQueryKey(
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'testnet',
    '/testnet/ntp1/tokenmetadata/{tokenid}/{utxo}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTestnetNtp1TokenmetadataTokenidUtxoQueryOptions<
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
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1TokenmetadataTokenidUtxoQueryKey>
  >({
    queryKey: getTestnetNtp1TokenmetadataTokenidUtxoQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .tokenmetadata(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenmetadataTokenidUtxoQueryKey>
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
      ...getTestnetNtp1TokenmetadataTokenidUtxoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1TokenmetadataTokenidUtxo<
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
  params: Parameters<typeof client.testnet.ntp1.tokenmetadata>[0],
  params2: Parameters<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TokenmetadataTokenidUtxoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.testnet.ntp1.tokenmetadata>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1TokenmetadataTokenidUtxoQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTestnetNtp1TransactioninfoTxidQueryKey(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
) {
  return ['testnet', '/testnet/ntp1/transactioninfo/{txid}', params] as const
}

export function getTestnetNtp1TransactioninfoTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
  options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTestnetNtp1TransactioninfoTxidQueryKey>
  >({
    queryKey: getTestnetNtp1TransactioninfoTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.testnet.ntp1
        .transactioninfo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TransactioninfoTxidQueryKey>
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
      ...getTestnetNtp1TransactioninfoTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTestnetNtp1TransactioninfoTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.testnet.ntp1.transactioninfo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTestnetNtp1TransactioninfoTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.testnet.ntp1.transactioninfo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTestnetNtp1TransactioninfoTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
