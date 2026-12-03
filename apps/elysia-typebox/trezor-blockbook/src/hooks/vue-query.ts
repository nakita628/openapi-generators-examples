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

export function getApiKey() {
  return ['api'] as const
}

export function getWebsocketKey() {
  return ['websocket'] as const
}

export function getApiStatusQueryKey() {
  return ['api', '/api/status'] as const
}

export function getApiStatusQueryOptions(options?: Parameters<typeof client.api.status.get>[0]) {
  return {
    queryKey: getApiStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
          ReturnType<typeof getApiStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.status.get({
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

export function getApiIndexQueryKey() {
  return ['api', '/api/'] as const
}

export function getApiIndexQueryOptions(options?: Parameters<typeof client.api.get>[0]) {
  return {
    queryKey: getApiIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          ReturnType<typeof getApiIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.get({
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

export function getApiV2BlockIndexHeightQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['block-index']>[0]>,
) {
  return ['api', '/api/v2/block-index/{height}', toValue(params)] as const
}

export function getApiV2BlockIndexHeightQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['block-index']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['block-index']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BlockIndexHeightQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['block-index'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['block-index']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['block-index']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BlockIndexHeightQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2BlockIndexHeightQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['block-index'](toValue(params)).get({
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

export function getApiV2BlockBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.block>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/block/{blockId}', toValue(params), keyArgs] as const
}

export function getApiV2BlockBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.block>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BlockBlockIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .block(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.block>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.block>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BlockBlockIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2BlockBlockIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .block(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2RawblockBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.rawblock>[0]>,
) {
  return ['api', '/api/v2/rawblock/{blockId}', toValue(params)] as const
}

export function getApiV2RawblockBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.rawblock>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.rawblock>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RawblockBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .rawblock(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.rawblock>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.rawblock>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RawblockBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2RawblockBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .rawblock(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV2BlockFiltersIndexQueryOptions(
  options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0],
) {
  return {
    queryKey: getApiV2BlockFiltersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['block-filters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['block-filters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BlockFiltersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['block-filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BlockFiltersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['block-filters'].get({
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

export function getApiV2TxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.tx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tx/{txid}', toValue(params), keyArgs] as const
}

export function getApiV2TxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.tx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TxTxidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .tx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.tx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.tx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TxTxidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .tx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2TxSpecificTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['tx-specific']>[0]>,
) {
  return ['api', '/api/v2/tx-specific/{txid}', toValue(params)] as const
}

export function getApiV2TxSpecificTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['tx-specific']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TxSpecificTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['tx-specific'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['tx-specific']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['tx-specific']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TxSpecificTxidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2TxSpecificTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['tx-specific'](toValue(params)).get({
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

export function getApiRawtxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rawtx>[0]>,
) {
  return ['api', '/api/rawtx/{txid}', toValue(params)] as const
}

export function getApiRawtxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rawtx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.rawtx>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiRawtxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .rawtx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiRawtxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.rawtx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.rawtx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiRawtxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.rawtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiRawtxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .rawtx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2SendtxHexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.sendtx>[0]>,
) {
  return ['api', '/api/v2/sendtx/{hex}', toValue(params)] as const
}

export function getApiV2SendtxHexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.sendtx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.sendtx>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2SendtxHexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .sendtx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.sendtx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.sendtx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2SendtxHexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2SendtxHexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .sendtx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.sendtx.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.sendtx.post>[0]
            options?: Parameters<typeof client.api.v2.sendtx.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.address>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/address/{address}', toValue(params), keyArgs] as const
}

export function getApiV2AddressAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.address>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.address>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AddressAddressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .address(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.address>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.address>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AddressAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2AddressAddressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .address(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2XpubXpubQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.xpub>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/xpub/{xpub}', toValue(params), keyArgs] as const
}

export function getApiV2XpubXpubQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.xpub>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2XpubXpubQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .xpub(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.xpub>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.xpub>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2XpubXpubQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.xpub>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2XpubXpubQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .xpub(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2UtxoDescriptorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.utxo>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/utxo/{descriptor}', toValue(params), keyArgs] as const
}

export function getApiV2UtxoDescriptorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.utxo>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.utxo>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UtxoDescriptorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .utxo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.utxo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.utxo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UtxoDescriptorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2UtxoDescriptorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .utxo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2BalancehistoryDescriptorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.balancehistory>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/balancehistory/{descriptor}', toValue(params), keyArgs] as const
}

export function getApiV2BalancehistoryDescriptorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.balancehistory>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.balancehistory>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BalancehistoryDescriptorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .balancehistory(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.balancehistory>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.balancehistory>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BalancehistoryDescriptorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2BalancehistoryDescriptorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .balancehistory(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2ContractContractQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.contract>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contract/{contract}', toValue(params), keyArgs] as const
}

export function getApiV2ContractContractQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.contract>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.contract>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ContractContractQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .contract(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.contract>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.contract>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContractContractQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2ContractContractQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .contract(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2EstimatefeeBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.estimatefee>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/estimatefee/{blocks}', toValue(params), keyArgs] as const
}

export function getApiV2EstimatefeeBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.estimatefee>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.estimatefee>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EstimatefeeBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .estimatefee(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.estimatefee>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.estimatefee>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EstimatefeeBlocksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2EstimatefeeBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .estimatefee(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2FeestatsBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.feestats>[0]>,
) {
  return ['api', '/api/v2/feestats/{blockId}', toValue(params)] as const
}

export function getApiV2FeestatsBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.feestats>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.feestats>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2FeestatsBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .feestats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.feestats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.feestats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2FeestatsBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV2FeestatsBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .feestats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiV2TickersIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.tickers.get>[0],
) {
  return {
    queryKey: getApiV2TickersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TickersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tickers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.tickers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2TickersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TickersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.tickers.get({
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

export function getApiV2MultiTickersIndexQueryKey(
  options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/multi-tickers/', keyArgs] as const
}

export function getApiV2MultiTickersIndexQueryOptions(
  options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0],
) {
  return {
    queryKey: getApiV2MultiTickersIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['multi-tickers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['multi-tickers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MultiTickersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['multi-tickers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MultiTickersIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['multi-tickers'].get({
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

export function getApiV2TickersListIndexQueryKey(
  options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tickers-list/', keyArgs] as const
}

export function getApiV2TickersListIndexQueryOptions(
  options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0],
) {
  return {
    queryKey: getApiV2TickersListIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['tickers-list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['tickers-list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TickersListIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2)['tickers-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TickersListIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['tickers-list'].get({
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

export function getApiV1BlockIndexHeightQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['block-index']>[0]>,
) {
  return ['api', '/api/v1/block-index/{height}', toValue(params)] as const
}

export function getApiV1BlockIndexHeightQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['block-index']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['block-index']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BlockIndexHeightQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['block-index'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['block-index']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['block-index']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BlockIndexHeightQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1BlockIndexHeightQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['block-index'](toValue(params)).get({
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

export function getApiV1TxTxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tx>[0]>,
) {
  return ['api', '/api/v1/tx/{txid}', toValue(params)] as const
}

export function getApiV1TxTxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.tx>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TxTxidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TxTxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TxTxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TxTxidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1AddressAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.address>[0]>,
) {
  return ['api', '/api/v1/address/{address}', toValue(params)] as const
}

export function getApiV1AddressAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.address>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.address>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AddressAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .address(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.address>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.address>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AddressAddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1AddressAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .address(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1UtxoAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.utxo>[0]>,
) {
  return ['api', '/api/v1/utxo/{address}', toValue(params)] as const
}

export function getApiV1UtxoAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.utxo>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.utxo>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1UtxoAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .utxo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.utxo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.utxo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UtxoAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.utxo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1UtxoAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .utxo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BlockBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.block>[0]>,
) {
  return ['api', '/api/v1/block/{blockId}', toValue(params)] as const
}

export function getApiV1BlockBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.block>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.block>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BlockBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .block(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.block>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.block>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BlockBlockIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.block>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BlockBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .block(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EstimatefeeBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.estimatefee>[0]>,
) {
  return ['api', '/api/v1/estimatefee/{blocks}', toValue(params)] as const
}

export function getApiV1EstimatefeeBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.estimatefee>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.estimatefee>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EstimatefeeBlocksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .estimatefee(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.estimatefee>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.estimatefee>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EstimatefeeBlocksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1EstimatefeeBlocksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .estimatefee(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1SendtxHexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sendtx>[0]>,
) {
  return ['api', '/api/v1/sendtx/{hex}', toValue(params)] as const
}

export function getApiV1SendtxHexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sendtx>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.sendtx>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SendtxHexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .sendtx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.sendtx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sendtx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SendtxHexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sendtx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SendtxHexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .sendtx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.sendtx.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sendtx.post>[0]
            options?: Parameters<typeof client.api.v1.sendtx.post>[1]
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

export function getWebsocketQueryOptions(options?: Parameters<typeof client.websocket.get>[0]) {
  return {
    queryKey: getWebsocketQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.websocket.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebsocket<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.websocket.get>>, { error: null }>['data'],
          ReturnType<typeof getWebsocketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.websocket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebsocketQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.websocket.get({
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
