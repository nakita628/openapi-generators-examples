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

export function getApiKey() {
  return ['api'] as const
}

export function getWebsocketKey() {
  return ['websocket'] as const
}

export function getApiStatusQueryKey() {
  return ['api', '/api/status'] as const
}

export function getApiStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStatusQueryKey>
  >({
    queryKey: getApiStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiIndexQueryKey() {
  return ['api', '/api/'] as const
}

export function getApiIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIndexQueryKey>
  >({
    queryKey: getApiIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BlockIndexHeightQueryKey(
  params: Parameters<(typeof client.api.v2)['block-index']>[0],
) {
  return ['api', '/api/v2/block-index/{height}', params] as const
}

export function getApiV2BlockIndexHeightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['block-index']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['block-index']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BlockIndexHeightQueryKey>
  >({
    queryKey: getApiV2BlockIndexHeightQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['block-index'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BlockIndexHeight<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['block-index']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockIndexHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BlockIndexHeightQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BlockIndexHeight<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['block-index']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockIndexHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BlockIndexHeightQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BlockBlockIdQueryKey(
  params: Parameters<typeof client.api.v2.block>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/block/{blockId}', params, keyArgs] as const
}

export function getApiV2BlockBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.block>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BlockBlockIdQueryKey>
  >({
    queryKey: getApiV2BlockBlockIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .block(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BlockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.block>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BlockBlockIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BlockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.block>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BlockBlockIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2RawblockBlockIdQueryKey(
  params: Parameters<typeof client.api.v2.rawblock>[0],
) {
  return ['api', '/api/v2/rawblock/{blockId}', params] as const
}

export function getApiV2RawblockBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.rawblock>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.rawblock>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RawblockBlockIdQueryKey>
  >({
    queryKey: getApiV2RawblockBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .rawblock(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RawblockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.rawblock>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RawblockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.rawblock>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2RawblockBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2RawblockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.rawblock>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RawblockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.rawblock>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2RawblockBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BlockFiltersIndexQueryKey(
  options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/block-filters/', keyArgs] as const
}

export function getApiV2BlockFiltersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BlockFiltersIndexQueryKey>
  >({
    queryKey: getApiV2BlockFiltersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['block-filters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BlockFiltersIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockFiltersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2BlockFiltersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BlockFiltersIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BlockFiltersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2BlockFiltersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TxTxidQueryKey(
  params: Parameters<typeof client.api.v2.tx>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tx/{txid}', params, keyArgs] as const
}

export function getApiV2TxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v2.tx>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TxTxidQueryKey>
  >({
    queryKey: getApiV2TxTxidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .tx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v2.tx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v2.tx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TxSpecificTxidQueryKey(
  params: Parameters<(typeof client.api.v2)['tx-specific']>[0],
) {
  return ['api', '/api/v2/tx-specific/{txid}', params] as const
}

export function getApiV2TxSpecificTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['tx-specific']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TxSpecificTxidQueryKey>
  >({
    queryKey: getApiV2TxSpecificTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['tx-specific'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TxSpecificTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['tx-specific']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TxSpecificTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TxSpecificTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TxSpecificTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['tx-specific']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TxSpecificTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TxSpecificTxidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiRawtxTxidQueryKey(params: Parameters<typeof client.api.rawtx>[0]) {
  return ['api', '/api/rawtx/{txid}', params] as const
}

export function getApiRawtxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rawtx>[0],
  options?: Parameters<ReturnType<typeof client.api.rawtx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRawtxTxidQueryKey>
  >({
    queryKey: getApiRawtxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .rawtx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rawtx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRawtxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRawtxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.rawtx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRawtxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRawtxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2SendtxHexQueryKey(params: Parameters<typeof client.api.v2.sendtx>[0]) {
  return ['api', '/api/v2/sendtx/{hex}', params] as const
}

export function getApiV2SendtxHexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.sendtx>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.sendtx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SendtxHexQueryKey>
  >({
    queryKey: getApiV2SendtxHexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .sendtx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SendtxHex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.sendtx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SendtxHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2SendtxHexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2SendtxHex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.sendtx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SendtxHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2SendtxHexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2SendtxIndexMutationKey() {
  return ['api', '/api/v2/sendtx/', 'POST'] as const
}

export function getPostApiV2SendtxIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.sendtx.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.sendtx.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.sendtx.post>[0]
      options?: Parameters<typeof client.api.v2.sendtx.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2SendtxIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.sendtx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2SendtxIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.sendtx.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.sendtx.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.sendtx.post>[0]
          options?: Parameters<typeof client.api.v2.sendtx.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2SendtxIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AddressAddressQueryKey(
  params: Parameters<typeof client.api.v2.address>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/address/{address}', params, keyArgs] as const
}

export function getApiV2AddressAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.address>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AddressAddressQueryKey>
  >({
    queryKey: getApiV2AddressAddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .address(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AddressAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.address>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AddressAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AddressAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AddressAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.address>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AddressAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AddressAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2XpubXpubQueryKey(
  params: Parameters<typeof client.api.v2.xpub>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/xpub/{xpub}', params, keyArgs] as const
}

export function getApiV2XpubXpubQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.xpub>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2XpubXpubQueryKey>
  >({
    queryKey: getApiV2XpubXpubQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .xpub(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2XpubXpub<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.xpub>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2XpubXpubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2XpubXpubQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2XpubXpub<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.xpub>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2XpubXpubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2XpubXpubQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2UtxoDescriptorQueryKey(
  params: Parameters<typeof client.api.v2.utxo>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/utxo/{descriptor}', params, keyArgs] as const
}

export function getApiV2UtxoDescriptorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.utxo>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UtxoDescriptorQueryKey>
  >({
    queryKey: getApiV2UtxoDescriptorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .utxo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UtxoDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.utxo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UtxoDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UtxoDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UtxoDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.utxo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UtxoDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UtxoDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BalancehistoryDescriptorQueryKey(
  params: Parameters<typeof client.api.v2.balancehistory>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/balancehistory/{descriptor}', params, keyArgs] as const
}

export function getApiV2BalancehistoryDescriptorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.balancehistory>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BalancehistoryDescriptorQueryKey>
  >({
    queryKey: getApiV2BalancehistoryDescriptorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .balancehistory(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BalancehistoryDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.balancehistory>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BalancehistoryDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BalancehistoryDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BalancehistoryDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.balancehistory>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BalancehistoryDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BalancehistoryDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ContractContractQueryKey(
  params: Parameters<typeof client.api.v2.contract>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contract/{contract}', params, keyArgs] as const
}

export function getApiV2ContractContractQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.contract>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContractContractQueryKey>
  >({
    queryKey: getApiV2ContractContractQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .contract(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContractContract<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.contract>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContractContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContractContractQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContractContract<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.contract>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContractContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContractContractQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EstimatefeeBlocksQueryKey(
  params: Parameters<typeof client.api.v2.estimatefee>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/estimatefee/{blocks}', params, keyArgs] as const
}

export function getApiV2EstimatefeeBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.estimatefee>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EstimatefeeBlocksQueryKey>
  >({
    queryKey: getApiV2EstimatefeeBlocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .estimatefee(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EstimatefeeBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.estimatefee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EstimatefeeBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EstimatefeeBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EstimatefeeBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.estimatefee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EstimatefeeBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EstimatefeeBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2FeestatsBlockIdQueryKey(
  params: Parameters<typeof client.api.v2.feestats>[0],
) {
  return ['api', '/api/v2/feestats/{blockId}', params] as const
}

export function getApiV2FeestatsBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.feestats>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.feestats>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2FeestatsBlockIdQueryKey>
  >({
    queryKey: getApiV2FeestatsBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .feestats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2FeestatsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.feestats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FeestatsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.feestats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2FeestatsBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2FeestatsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.feestats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FeestatsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.feestats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2FeestatsBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2TickersIndexQueryKey(
  options?: Parameters<typeof client.api.v2.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tickers/', keyArgs] as const
}

export function getApiV2TickersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tickers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.tickers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TickersIndexQueryKey>
  >({
    queryKey: getApiV2TickersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TickersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tickers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TickersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TickersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TickersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tickers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TickersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TickersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MultiTickersIndexQueryKey(
  options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/multi-tickers/', keyArgs] as const
}

export function getApiV2MultiTickersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MultiTickersIndexQueryKey>
  >({
    queryKey: getApiV2MultiTickersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['multi-tickers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MultiTickersIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MultiTickersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2MultiTickersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MultiTickersIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MultiTickersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2MultiTickersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TickersListIndexQueryKey(
  options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tickers-list/', keyArgs] as const
}

export function getApiV2TickersListIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TickersListIndexQueryKey>
  >({
    queryKey: getApiV2TickersListIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['tickers-list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TickersListIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TickersListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2TickersListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TickersListIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TickersListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2TickersListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BlockIndexHeightQueryKey(
  params: Parameters<(typeof client.api.v1)['block-index']>[0],
) {
  return ['api', '/api/v1/block-index/{height}', params] as const
}

export function getApiV1BlockIndexHeightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['block-index']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['block-index']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BlockIndexHeightQueryKey>
  >({
    queryKey: getApiV1BlockIndexHeightQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['block-index'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BlockIndexHeight<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['block-index']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlockIndexHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BlockIndexHeightQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BlockIndexHeight<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['block-index']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlockIndexHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['block-index']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BlockIndexHeightQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1TxTxidQueryKey(params: Parameters<typeof client.api.v1.tx>[0]) {
  return ['api', '/api/v1/tx/{txid}', params] as const
}

export function getApiV1TxTxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tx>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TxTxidQueryKey>
  >({
    queryKey: getApiV1TxTxidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .tx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TxTxidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TxTxidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AddressAddressQueryKey(
  params: Parameters<typeof client.api.v1.address>[0],
) {
  return ['api', '/api/v1/address/{address}', params] as const
}

export function getApiV1AddressAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.address>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.address>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AddressAddressQueryKey>
  >({
    queryKey: getApiV1AddressAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .address(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AddressAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.address>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AddressAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.address>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AddressAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AddressAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.address>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AddressAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.address>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AddressAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1UtxoAddressQueryKey(params: Parameters<typeof client.api.v1.utxo>[0]) {
  return ['api', '/api/v1/utxo/{address}', params] as const
}

export function getApiV1UtxoAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.utxo>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.utxo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UtxoAddressQueryKey>
  >({
    queryKey: getApiV1UtxoAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .utxo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UtxoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.utxo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UtxoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.utxo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UtxoAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UtxoAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.utxo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UtxoAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.utxo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UtxoAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BlockBlockIdQueryKey(params: Parameters<typeof client.api.v1.block>[0]) {
  return ['api', '/api/v1/block/{blockId}', params] as const
}

export function getApiV1BlockBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.block>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.block>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BlockBlockIdQueryKey>
  >({
    queryKey: getApiV1BlockBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .block(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BlockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.block>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BlockBlockIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BlockBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.block>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlockBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BlockBlockIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1EstimatefeeBlocksQueryKey(
  params: Parameters<typeof client.api.v1.estimatefee>[0],
) {
  return ['api', '/api/v1/estimatefee/{blocks}', params] as const
}

export function getApiV1EstimatefeeBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.estimatefee>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.estimatefee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EstimatefeeBlocksQueryKey>
  >({
    queryKey: getApiV1EstimatefeeBlocksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .estimatefee(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EstimatefeeBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.estimatefee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EstimatefeeBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.estimatefee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1EstimatefeeBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EstimatefeeBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.estimatefee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EstimatefeeBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.estimatefee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1EstimatefeeBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SendtxHexQueryKey(params: Parameters<typeof client.api.v1.sendtx>[0]) {
  return ['api', '/api/v1/sendtx/{hex}', params] as const
}

export function getApiV1SendtxHexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sendtx>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.sendtx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SendtxHexQueryKey>
  >({
    queryKey: getApiV1SendtxHexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .sendtx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SendtxHex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sendtx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SendtxHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SendtxHexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SendtxHex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sendtx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SendtxHexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SendtxHexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1SendtxIndexMutationKey() {
  return ['api', '/api/v1/sendtx/', 'POST'] as const
}

export function getPostApiV1SendtxIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sendtx.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sendtx.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sendtx.post>[0]
      options?: Parameters<typeof client.api.v1.sendtx.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SendtxIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sendtx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SendtxIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sendtx.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.sendtx.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.sendtx.post>[0]
          options?: Parameters<typeof client.api.v1.sendtx.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SendtxIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebsocketQueryKey() {
  return ['websocket', '/websocket'] as const
}

export function getWebsocketQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.get>>['error'], null>,
>(options?: Parameters<typeof client.websocket.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebsocketQueryKey>
  >({
    queryKey: getWebsocketQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.websocket.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebsocket<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebsocketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.websocket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebsocketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebsocket<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebsocketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.websocket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebsocketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
