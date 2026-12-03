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

export function getOrdersKey() {
  return ['orders'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostOrdersV3BatchesChangeOrdersMutationKey() {
  return ['orders', '/orders/v3/batches/changeOrders', 'POST'] as const
}

export function getPostOrdersV3BatchesChangeOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orders.v3.batches.changeOrders.post>[0]
      options: Parameters<typeof client.orders.v3.batches.changeOrders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3BatchesChangeOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.batches.changeOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3BatchesChangeOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.orders.v3.batches.changeOrders.post>[0]
          options: Parameters<typeof client.orders.v3.batches.changeOrders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3BatchesChangeOrdersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3BatchesChangeOrdersChangeOrderTypeMutationKey() {
  return ['orders', '/orders/v3/batches/changeOrders/{changeOrderType}', 'POST'] as const
}

export function getPostOrdersV3BatchesChangeOrdersChangeOrderTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders.v3.batches.changeOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[0]
      options: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3BatchesChangeOrdersChangeOrderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.batches
        .changeOrders(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3BatchesChangeOrdersChangeOrderType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3.batches.changeOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[0]
          options: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3BatchesChangeOrdersChangeOrderTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3BatchesClearMerchantOrderInfosMutationKey() {
  return ['orders', '/orders/v3/batches/clearMerchantOrderInfos', 'POST'] as const
}

export function getPostOrdersV3BatchesClearMerchantOrderInfosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[0]
      options?: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3BatchesClearMerchantOrderInfosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.batches.clearMerchantOrderInfos.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3BatchesClearMerchantOrderInfos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[0]
          options?: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3BatchesClearMerchantOrderInfosMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3BatchesSetMerchantOrderInfosMutationKey() {
  return ['orders', '/orders/v3/batches/setMerchantOrderInfos', 'POST'] as const
}

export function getPostOrdersV3BatchesSetMerchantOrderInfosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[0]
      options?: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3BatchesSetMerchantOrderInfosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.batches.setMerchantOrderInfos.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3BatchesSetMerchantOrderInfos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[0]
          options?: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3BatchesSetMerchantOrderInfosMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3HarvestMutationKey() {
  return ['orders', '/orders/v3/harvest', 'POST'] as const
}

export function getPostOrdersV3HarvestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.orders.v3.harvest.post>[0]
      options?: Parameters<typeof client.orders.v3.harvest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3HarvestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.harvest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3Harvest<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.orders.v3.harvest.post>[0]
          options?: Parameters<typeof client.orders.v3.harvest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3HarvestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3ListFullMutationKey() {
  return ['orders', '/orders/v3/list/full', 'POST'] as const
}

export function getPostOrdersV3ListFullMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.v3.list.full.post>[0]
      options: Parameters<typeof client.orders.v3.list.full.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3ListFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.list.full.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3ListFull<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.orders.v3.list.full.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.orders.v3.list.full.post>[0]
          options: Parameters<typeof client.orders.v3.list.full.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3ListFullMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3ListLightMutationKey() {
  return ['orders', '/orders/v3/list/light', 'POST'] as const
}

export function getPostOrdersV3ListLightMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.light.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.v3.list.light.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.v3.list.light.post>[0]
      options?: Parameters<typeof client.orders.v3.list.light.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3ListLightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3.list.light.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3ListLight<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.light.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.orders.v3.list.light.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.orders.v3.list.light.post>[0]
          options?: Parameters<typeof client.orders.v3.list.light.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3ListLightMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryKey(
  options?: Parameters<
    typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode', keyArgs] as const
}

export function getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryKey>
  >({
    queryKey: getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersV3LovOrderManagementReadyMarketplaceBusinessCode<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrdersV3LovOrderManagementReadyMarketplaceBusinessCode<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrdersV3StatusQueryKey(
  options?: Parameters<typeof client.orders.v3.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/v3/status', keyArgs] as const
}

export function getOrdersV3StatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.status.get>>['error'], null>,
>(options?: Parameters<typeof client.orders.v3.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersV3StatusQueryKey>
  >({
    queryKey: getOrdersV3StatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders.v3.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersV3Status<
  TData = Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3StatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.v3.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersV3StatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrdersV3Status<
  TData = Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3StatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.v3.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersV3StatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestMutationKey() {
  return ['orders', '/orders/v3/{marketplaceTechnicalCode}/{accountId}/harvest', 'POST'] as const
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.v3(params)(params2).harvest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdHarvest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
  >({
    queryKey: getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<TData, TError>(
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

export function useSuspenseOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<TData, TError>(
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

export function getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    params,
    params2,
    params3,
  ] as const
}

export function getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
  >({
    queryKey: getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<TData, TError>(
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

export function useSuspenseHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<TData, TError>(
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

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
    'POST',
  ] as const
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.orders.v3>>
        >['clearMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.orders.v3>>
          >['clearMerchantOrderInfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.orders.v3>>
        >['clearMerchantOrderInfo']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.orders.v3>>
        >['clearMerchantOrderInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .clearMerchantOrderInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.orders.v3>>
        >['clearMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.orders.v3>>
              >['clearMerchantOrderInfo']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.orders.v3>>
            >['clearMerchantOrderInfo']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.orders.v3>>
            >['clearMerchantOrderInfo']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    'POST',
  ] as const
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .harvest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history',
    params,
    params2,
    params3,
  ] as const
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey>
  >({
    queryKey: getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryKey(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>[0],
) {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history/{orderChangeExecutionUUID}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryKey
    >
  >({
    queryKey:
      getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .history(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
    'POST',
  ] as const
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['setMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.orders.v3>>
          >['setMerchantOrderInfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['setMerchantOrderInfo']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['setMerchantOrderInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)
        .setMerchantOrderInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['setMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.orders.v3>>
              >['setMerchantOrderInfo']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.orders.v3>>
            >['setMerchantOrderInfo']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.orders.v3>>
            >['setMerchantOrderInfo']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
    'POST',
  ] as const
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders
        .v3(params)(params2)(params3)(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PublicChannelsIndexQueryKey() {
  return ['v2', '/v2/public/channels/'] as const
}

export function getV2PublicChannelsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.public.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.public.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PublicChannelsIndexQueryKey>
  >({
    queryKey: getV2PublicChannelsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.public.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PublicChannelsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.public.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.public.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PublicChannelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PublicChannelsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.public.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.public.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PublicChannelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PublicChannelsCountryIsoCodeQueryKey(
  params: Parameters<typeof client.v2.public.channels>[0],
) {
  return ['v2', '/v2/public/channels/{countryIsoCode}', params] as const
}

export function getV2PublicChannelsCountryIsoCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.channels>[0],
  options: Parameters<ReturnType<typeof client.v2.public.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PublicChannelsCountryIsoCodeQueryKey>
  >({
    queryKey: getV2PublicChannelsCountryIsoCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.public
        .channels(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PublicChannelsCountryIsoCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.channels>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicChannelsCountryIsoCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.public.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2PublicChannelsCountryIsoCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PublicChannelsCountryIsoCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.channels>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicChannelsCountryIsoCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.public.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2PublicChannelsCountryIsoCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PublicLovIndexQueryKey() {
  return ['v2', '/v2/public/lov/'] as const
}

export function getV2PublicLovIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.lov.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.public.lov.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PublicLovIndexQueryKey>
  >({
    queryKey: getV2PublicLovIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.public.lov.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PublicLovIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.lov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicLovIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.public.lov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PublicLovIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PublicLovIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.lov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicLovIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.public.lov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PublicLovIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PublicLovListNameQueryKey(params: Parameters<typeof client.v2.public.lov>[0]) {
  return ['v2', '/v2/public/lov/{listName}', params] as const
}

export function getV2PublicLovListNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.lov>[0],
  options?: Parameters<ReturnType<typeof client.v2.public.lov>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PublicLovListNameQueryKey>
  >({
    queryKey: getV2PublicLovListNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.public
        .lov(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PublicLovListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.lov>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicLovListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.public.lov>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PublicLovListNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PublicLovListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.lov>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PublicLovListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.public.lov>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PublicLovListNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PublicSecurityLoginMutationKey() {
  return ['v2', '/v2/public/security/login', 'POST'] as const
}

export function getPostV2PublicSecurityLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.public.security.login.post>[0]
      options?: Parameters<typeof client.v2.public.security.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PublicSecurityLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.public.security.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PublicSecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.public.security.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.public.security.login.post>[0]
          options?: Parameters<typeof client.v2.public.security.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PublicSecurityLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PublicSecurityLostpasswordMutationKey() {
  return ['v2', '/v2/public/security/lostpassword', 'POST'] as const
}

export function getPostV2PublicSecurityLostpasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.public.security.lostpassword.post>[0]
      options?: Parameters<typeof client.v2.public.security.lostpassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PublicSecurityLostpasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.public.security.lostpassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PublicSecurityLostpassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.public.security.lostpassword.post>[0]
          options?: Parameters<typeof client.v2.public.security.lostpassword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PublicSecurityLostpasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PublicSecurityRegisterMutationKey() {
  return ['v2', '/v2/public/security/register', 'POST'] as const
}

export function getPostV2PublicSecurityRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.public.security.register.post>[0]
      options?: Parameters<typeof client.v2.public.security.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PublicSecurityRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.public.security.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PublicSecurityRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.public.security.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.public.security.register.post>[0]
          options?: Parameters<typeof client.v2.public.security.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PublicSecurityRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsIndexQueryKey() {
  return ['v2', '/v2/user/analytics/'] as const
}

export function getV2UserAnalyticsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.analytics.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsIndexQueryKey>
  >({
    queryKey: getV2UserAnalyticsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.analytics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserAnalyticsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.analytics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserAnalyticsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserAnalyticsReportsBydayMutationKey() {
  return ['v2', '/v2/user/analytics/reports/byday', 'POST'] as const
}

export function getPostV2UserAnalyticsReportsBydayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.analytics.reports.byday.post>[0]
      options?: Parameters<typeof client.v2.user.analytics.reports.byday.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsReportsBydayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.analytics.reports.byday.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsReportsByday<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.analytics.reports.byday.post>[0]
          options?: Parameters<typeof client.v2.user.analytics.reports.byday.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsReportsBydayMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsTrackingStatusQueryKey() {
  return ['v2', '/v2/user/analytics/tracking/status'] as const
}

export function getV2UserAnalyticsTrackingStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.analytics.tracking.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsTrackingStatusQueryKey>
  >({
    queryKey: getV2UserAnalyticsTrackingStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.analytics.tracking.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsTrackingStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsTrackingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.analytics.tracking.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsTrackingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsTrackingStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsTrackingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.analytics.tracking.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsTrackingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}', params] as const
}

export function getV2UserAnalyticsStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/all/{actionName}', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations.all(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsAllActionName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['optimisations']['all']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameMutationKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/bycategory/{catalogCategoryId}/{actionName}',
    'POST',
  ] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations.bycategory(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameMutationKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/bychannel/{channelId}/{actionName}',
    'POST',
  ] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations.bychannel(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameMutationKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/byproduct/{productId}/{actionName}',
    'POST',
  ] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations.byproduct(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsCopyMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/copy', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdOptimisationsCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdOptimisationsCopyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdOptimisationsActionNameMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/{actionName}', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdOptimisationsActionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdOptimisationsActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .optimisations(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdOptimisationsActionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdOptimisationsActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdReportsBycategoryMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/bycategory', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdReportsBycategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdReportsBycategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.bycategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdReportsBycategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdReportsBycategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdReportsBychannelMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/bychannel', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdReportsBychannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdReportsBychannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.bychannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdReportsBychannel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdReportsBychannelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdReportsBydayMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/byday', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdReportsBydayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdReportsBydayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.byday.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdReportsByday<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdReportsBydayMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdReportsByproductMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/byproduct', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdReportsByproductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdReportsByproductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.byproduct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdReportsByproduct<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdReportsByproductMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdReportsFiltersQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters', params] as const
}

export function getV2UserAnalyticsStoreIdReportsFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdReportsFiltersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdReportsFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdReportsFiltersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdReportsFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdReportsFiltersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
) {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}',
    params,
    params2,
  ] as const
}

export function getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.filters(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}', 'PUT'] as const
}

export function getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.filters(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}', 'DELETE'] as const
}

export function getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .reports.filters(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['reports']['filters']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdRulesQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/rules', params] as const
}

export function getV2UserAnalyticsStoreIdRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdRulesQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.analytics(params).rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdRulesExecutionsQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/rules/executions', params, keyArgs] as const
}

export function getV2UserAnalyticsStoreIdRulesExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdRulesExecutionsQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdRulesExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules.executions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdRulesExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdRulesExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRunMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/run', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.analytics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.analytics(params).rules.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRunMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdRulesRuleIdQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', params, params2] as const
}

export function getV2UserAnalyticsStoreIdRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdRulesRuleIdQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdRulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdRulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2UserAnalyticsStoreIdRulesRuleIdMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteV2UserAnalyticsStoreIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserAnalyticsStoreIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserAnalyticsStoreIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserAnalyticsStoreIdRulesRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2UserAnalyticsStoreIdRulesRuleIdMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', 'PATCH'] as const
}

export function getPatchV2UserAnalyticsStoreIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2UserAnalyticsStoreIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2UserAnalyticsStoreIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2UserAnalyticsStoreIdRulesRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdDisableMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/disable', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRuleIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRuleIdDisableMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdEnableMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/enable', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRuleIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRuleIdEnableMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/movedown', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .movedown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdMovedown<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/moveup', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .moveup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdMoveup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdRunMutationKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/run', 'POST'] as const
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserAnalyticsStoreIdRulesRuleIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .rules(params2)
        .run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserAnalyticsStoreIdRulesRuleIdRunMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdTrackingClicksQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/clicks', params, keyArgs] as const
}

export function getV2UserAnalyticsStoreIdTrackingClicksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdTrackingClicksQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdTrackingClicksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .tracking.clicks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdTrackingClicks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingClicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingClicksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdTrackingClicks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingClicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingClicksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdTrackingExternalordersQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/externalorders', params, keyArgs] as const
}

export function getV2UserAnalyticsStoreIdTrackingExternalordersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdTrackingExternalordersQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdTrackingExternalordersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .tracking.externalorders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdTrackingExternalorders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingExternalordersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingExternalordersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdTrackingExternalorders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingExternalordersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingExternalordersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdTrackingOrdersQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/orders', params, keyArgs] as const
}

export function getV2UserAnalyticsStoreIdTrackingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdTrackingOrdersQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdTrackingOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .tracking.orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdTrackingOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdTrackingOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserAnalyticsStoreIdTrackingStatusQueryKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/tracking/status', params] as const
}

export function getV2UserAnalyticsStoreIdTrackingStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAnalyticsStoreIdTrackingStatusQueryKey>
  >({
    queryKey: getV2UserAnalyticsStoreIdTrackingStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .analytics(params)
        .tracking.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserAnalyticsStoreIdTrackingStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserAnalyticsStoreIdTrackingStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAnalyticsStoreIdTrackingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserAnalyticsStoreIdTrackingStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsIndexQueryKey() {
  return ['v2', '/v2/user/catalogs/'] as const
}

export function getV2UserCatalogsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.catalogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsIndexQueryKey>
  >({
    queryKey: getV2UserCatalogsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.catalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCatalogsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCatalogsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserCatalogsBeezupColumnsQueryKey() {
  return ['v2', '/v2/user/catalogs/beezupColumns'] as const
}

export function getV2UserCatalogsBeezupColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.catalogs.beezupColumns.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsBeezupColumnsQueryKey>
  >({
    queryKey: getV2UserCatalogsBeezupColumnsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.catalogs.beezupColumns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsBeezupColumns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsBeezupColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.beezupColumns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsBeezupColumnsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsBeezupColumns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsBeezupColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.beezupColumns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsBeezupColumnsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsImportationsQueryKey() {
  return ['v2', '/v2/user/catalogs/importations'] as const
}

export function getV2UserCatalogsImportationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.catalogs.importations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsImportationsQueryKey>
  >({
    queryKey: getV2UserCatalogsImportationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.catalogs.importations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsImportations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsImportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.importations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCatalogsImportationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsImportations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsImportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.catalogs.importations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCatalogsImportationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}', params] as const
}

export function getV2UserCatalogsStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdAutoImportQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport', params] as const
}

export function getV2UserCatalogsStoreIdAutoImportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdAutoImportQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdAutoImportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdAutoImport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdAutoImportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdAutoImportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdAutoImport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdAutoImportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdAutoImportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2UserCatalogsStoreIdAutoImportMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport', 'DELETE'] as const
}

export function getDeleteV2UserCatalogsStoreIdAutoImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserCatalogsStoreIdAutoImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.catalogs(params).autoImport.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCatalogsStoreIdAutoImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserCatalogsStoreIdAutoImportMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportActivateMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/activate', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportActivateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportPauseMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/pause', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportPauseMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportResumeMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/resume', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportResumeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/scheduling/interval', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.scheduling.interval.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportSchedulingInterval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.catalogs
              >['autoImport']['scheduling']['interval']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v2.user.catalogs
            >['autoImport']['scheduling']['interval']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.catalogs
            >['autoImport']['scheduling']['interval']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/scheduling/schedules', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.user.catalogs
          >['autoImport']['scheduling']['schedules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['schedules']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['schedules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.scheduling.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportSchedulingSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['schedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.catalogs
              >['autoImport']['scheduling']['schedules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v2.user.catalogs
            >['autoImport']['scheduling']['schedules']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.catalogs
            >['autoImport']['scheduling']['schedules']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdAutoImportStartMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/start', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdAutoImportStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdAutoImportStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .autoImport.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdAutoImportStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdAutoImportStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdCatalogColumnsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/catalogColumns', params] as const
}

export function getV2UserCatalogsStoreIdCatalogColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdCatalogColumnsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdCatalogColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .catalogColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdCatalogColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCatalogColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdCatalogColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdCatalogColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCatalogColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdCatalogColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/catalogColumns/{columnId}/rename', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .catalogColumns(params2)
        .rename.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdCatalogColumnsColumnIdRename<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['catalogColumns']
              >['rename']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['catalogColumns']
            >['rename']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['catalogColumns']
            >['rename']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdCategoriesQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/categories', params] as const
}

export function getV2UserCatalogsStoreIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: Parameters<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdCategoriesQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .categories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdCustomColumnsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns', params] as const
}

export function getV2UserCatalogsStoreIdCustomColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdCustomColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdCustomColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdCustomColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdCustomColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdCustomColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/computeExpression', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns.computeExpression.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdCustomColumnsComputeExpression<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.catalogs
              >['customColumns']['computeExpression']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}', 'PUT'] as const
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCatalogsStoreIdCustomColumnsColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCatalogsStoreIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserCatalogsStoreIdCustomColumnsColumnIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}', 'DELETE'] as const
}

export function getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCatalogsStoreIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/customColumns/{columnId}/expression',
    params,
    params2,
  ] as const
}

export function getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']
          >['expression']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns(params2)
        .expression.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdCustomColumnsColumnIdExpression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['customColumns']
              >['expression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdCustomColumnsColumnIdExpression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['customColumns']
              >['expression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}/expression', 'PUT'] as const
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']
          >['expression']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns(params2)
        .expression.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCatalogsStoreIdCustomColumnsColumnIdExpression<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['customColumns']
              >['expression']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['customColumns']
            >['expression']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['customColumns']
            >['expression']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}/rename', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .customColumns(params2)
        .rename.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdCustomColumnsColumnIdRename<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['customColumns']
              >['rename']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['customColumns']
            >['rename']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['customColumns']
            >['rename']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/importations', params] as const
}

export function getV2UserCatalogsStoreIdImportationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsStartMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/start', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdImportationsStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdImportationsStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdImportationsStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}', params, params2] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}/cancel', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns',
    params,
    params2,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['catalogColumns']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['catalogColumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['catalogColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['catalogColumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['catalogColumns']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/ignore',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['ignore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
          >['ignore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['ignore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['ignore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns(params3)
        .ignore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['ignore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['catalogColumns']
              >['ignore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['ignore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['ignore']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/map',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['map']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
          >['map']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['map']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['map']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns(params3)
        .map.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['map']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['catalogColumns']
              >['map']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['map']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['map']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/reattend',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['reattend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
          >['reattend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['reattend']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['reattend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns(params3)
        .reattend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['reattend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['catalogColumns']
              >['reattend']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['reattend']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['reattend']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/unmap',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['unmap']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
          >['unmap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['unmap']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['unmap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .catalogColumns(params3)
        .unmap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
        >['unmap']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['catalogColumns']
              >['unmap']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['unmap']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['catalogColumns']
            >['unmap']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}/commit', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['commit']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/commitColumns',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['commitColumns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['commitColumns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['commitColumns']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['commitColumns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .commitColumns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['commitColumns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['commitColumns']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['commitColumns']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['commitColumns']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/configureRemainingCatalogColumns',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['configureRemainingCatalogColumns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['configureRemainingCatalogColumns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['configureRemainingCatalogColumns']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['configureRemainingCatalogColumns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .configureRemainingCatalogColumns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['configureRemainingCatalogColumns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['configureRemainingCatalogColumns']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['configureRemainingCatalogColumns']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['configureRemainingCatalogColumns']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns',
    params,
    params2,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['customColumns']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['customColumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    'PUT',
  ] as const
}

export function getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    'DELETE',
  ] as const
}

export function getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/expression',
    params,
    params2,
    params3,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
    >['expression']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
          >['expression']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryKey
    >
  >({
    queryKey:
      getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns(params3)
        .expression.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['expression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
      >['expression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['expression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['expression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
      >['expression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/map',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['map']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
          >['map']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['map']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['map']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns(params3)
        .map.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['map']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['map']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['map']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['map']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/unmap',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['unmap']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
          >['unmap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['unmap']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['unmap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .customColumns(params3)
        .unmap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
        >['unmap']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['customColumns']
              >['unmap']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['unmap']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['customColumns']
            >['unmap']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryKey
    >
  >({
    queryKey:
      getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .productSamples(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['productSamples']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.catalogs>['importations']
                >['productSamples']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
    >['customColumns']
  >[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}/customColumns/{columnId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
    >['customColumns']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
      >['customColumns']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['productSamples']
            >['customColumns']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryKey
    >
  >({
    queryKey:
      getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .productSamples(params3)
        .customColumns(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
    >['customColumns']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.user.catalogs>['importations']
                  >['productSamples']
                >['customColumns']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['customColumns']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
          >['customColumns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
    >['customColumns']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.user.catalogs>['importations']
                  >['productSamples']
                >['customColumns']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['customColumns']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListMutationKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/products/list',
    'POST',
  ] as const
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['products']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['products']['list']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['products']['list']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['products']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .products.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdImportationsExecutionIdProductsList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['products']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['products']['list']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['products']['list']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.catalogs>['importations']
            >['products']['list']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/report',
    params,
    params2,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .report.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdReport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['report']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdReportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/technicalProgression',
    params,
    params2,
  ] as const
}

export function getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.user.catalogs>['importations']
    >['technicalProgression']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['importations']
          >['technicalProgression']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .importations(params2)
        .technicalProgression.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['technicalProgression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['technicalProgression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.catalogs>['importations']
        >['technicalProgression']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['technicalProgression']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['technicalProgression']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdInputConfigurationQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/inputConfiguration', params] as const
}

export function getV2UserCatalogsStoreIdInputConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdInputConfigurationQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdInputConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .inputConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdInputConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdInputConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdInputConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdInputConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdInputConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdInputConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdProductsQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/catalogs/{storeId}/products', params, keyArgs] as const
}

export function getV2UserCatalogsStoreIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdProductsQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .products.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCatalogsStoreIdProductsListMutationKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/products/list', 'POST'] as const
}

export function getPostV2UserCatalogsStoreIdProductsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCatalogsStoreIdProductsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .products.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCatalogsStoreIdProductsList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCatalogsStoreIdProductsListMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdProductsRandomQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/products/random', params] as const
}

export function getV2UserCatalogsStoreIdProductsRandomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdProductsRandomQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdProductsRandomQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .products.random.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdProductsRandom<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdProductsRandomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdProductsRandom<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdProductsRandomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCatalogsStoreIdProductsProductIdQueryKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/products/{productId}', params, params2] as const
}

export function getV2UserCatalogsStoreIdProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCatalogsStoreIdProductsProductIdQueryKey>
  >({
    queryKey: getV2UserCatalogsStoreIdProductsProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .catalogs(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCatalogsStoreIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCatalogsStoreIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCatalogsStoreIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCatalogsStoreIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCatalogsStoreIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsIndexQueryKey(
  options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/channelCatalogs/', keyArgs] as const
}

export function getV2UserChannelCatalogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsIndexQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.channelCatalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserChannelCatalogsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserChannelCatalogsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsIndexMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/', 'POST'] as const
}

export function getPostV2UserChannelCatalogsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.channelCatalogs.post>[0]
      options?: Parameters<typeof client.v2.user.channelCatalogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.channelCatalogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.channelCatalogs.post>[0]
          options?: Parameters<typeof client.v2.user.channelCatalogs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelCatalogsIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsFilterOperatorsQueryKey() {
  return ['v2', '/v2/user/channelCatalogs/filterOperators'] as const
}

export function getV2UserChannelCatalogsFilterOperatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.channelCatalogs.filterOperators.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsFilterOperatorsQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsFilterOperatorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.channelCatalogs.filterOperators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsFilterOperators<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsFilterOperatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.channelCatalogs.filterOperators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsFilterOperatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsFilterOperators<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsFilterOperatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.channelCatalogs.filterOperators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsFilterOperatorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsProductsMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/products', 'POST'] as const
}

export function getPostV2UserChannelCatalogsProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.channelCatalogs.products.post>[0]
      options?: Parameters<typeof client.v2.user.channelCatalogs.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.channelCatalogs.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsProducts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.channelCatalogs.products.post>[0]
          options?: Parameters<typeof client.v2.user.channelCatalogs.products.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelCatalogsProductsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}', params] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}', 'DELETE'] as const
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserChannelCatalogsChannelCatalogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.channelCatalogs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserChannelCatalogsChannelCatalogIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/categories', params] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/categories/configure', 'POST'] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .categories.configure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/categories/disableMapping',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .categories.disableMapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.channelCatalogs
              >['categories']['disableMapping']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['categories']['disableMapping']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['categories']['disableMapping']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/categories/reenableMapping',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .categories.reenableMapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.channelCatalogs
              >['categories']['reenableMapping']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['categories']['reenableMapping']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['categories']['reenableMapping']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/columnMappings', 'PUT'] as const
}

export function getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .columnMappings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserChannelCatalogsChannelCatalogIdColumnMappings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdDisableMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/disable', 'POST'] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelCatalogsChannelCatalogIdDisableMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdEnableMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/enable', 'POST'] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelCatalogsChannelCatalogIdEnableMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters', params] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .exclusionFilters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters', 'PUT'] as const
}

export function getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .exclusionFilters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache', params] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .exportations.cache.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdExportationsCache<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdExportationsCache<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExportationsCacheQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache/clear',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['clear']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.user.channelCatalogs
          >['exportations']['cache']['clear']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['clear']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['clear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .exportations.cache.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['clear']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.channelCatalogs
              >['exportations']['cache']['clear']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['exportations']['cache']['clear']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.channelCatalogs
            >['exportations']['cache']['clear']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options: Parameters<
    ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/exportations/history',
    params,
    keyArgs,
  ] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options: Parameters<
    ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .exportations.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdExportationsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdExportationsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products', 'POST'] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelCatalogsChannelCatalogIdProductsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products/counters', params] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products.counters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdProductsCounters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdProductsCounters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsCountersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsExportMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products/export', 'POST'] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdProductsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProductsExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdProductsExportMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}',
    params,
    params2,
  ] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryKey>
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/disable',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']
          >['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['disable']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['disable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['disable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides',
    'PUT',
  ] as const
}

export function getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']
          >['overrides']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .overrides.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['overrides']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['overrides']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['overrides']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy',
    params,
    params2,
  ] as const
}

export function getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.user.channelCatalogs>['products']
    >['overrides']['copy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']
          >['overrides']['copy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryKey
    >
  >({
    queryKey: getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .overrides.copy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['overrides']['copy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']
      >['overrides']['copy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['overrides']['copy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']
      >['overrides']['copy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']
          >['overrides']['copy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .overrides.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['overrides']['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['overrides']['copy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['overrides']['copy']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['overrides']['copy']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/{channelColumnId}',
    'DELETE',
  ] as const
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .overrides(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.channelCatalogs>['products']
                >['overrides']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableMutationKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/reenable',
    'POST',
  ] as const
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['reenable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']
          >['reenable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['reenable']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['reenable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .products(params2)
        .reenable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']
        >['reenable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.channelCatalogs>['products']
              >['reenable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['reenable']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']
            >['reenable']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/settings/cost', 'PUT'] as const
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .settings.cost.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserChannelCatalogsChannelCatalogIdSettingsCost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralMutationKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/settings/general', 'PUT'] as const
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user
        .channelCatalogs(params)
        .settings.general.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserChannelCatalogsChannelCatalogIdSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserChannelsIndexQueryKey(
  options: Parameters<typeof client.v2.user.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/channels/', keyArgs] as const
}

export function getV2UserChannelsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channels.get>>['error'], null>,
>(options: Parameters<typeof client.v2.user.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelsIndexQueryKey>
  >({
    queryKey: getV2UserChannelsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.user.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2UserChannelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserChannelsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.user.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2UserChannelsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserChannelsChannelIdQueryKey(
  params: Parameters<typeof client.v2.user.channels>[0],
) {
  return ['v2', '/v2/user/channels/{channelId}', params] as const
}

export function getV2UserChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelsChannelIdQueryKey>
  >({
    queryKey: getV2UserChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserChannelsChannelIdCategoriesQueryKey(
  params: Parameters<typeof client.v2.user.channels>[0],
) {
  return ['v2', '/v2/user/channels/{channelId}/categories', params] as const
}

export function getV2UserChannelsChannelIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options: Parameters<ReturnType<typeof client.v2.user.channels>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserChannelsChannelIdCategoriesQueryKey>
  >({
    queryKey: getV2UserChannelsChannelIdCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .channels(params)
        .categories.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserChannelsChannelIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsChannelIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.channels>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserChannelsChannelIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserChannelsChannelIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserChannelsChannelIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.user.channels>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserChannelsChannelIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserChannelsChannelIdColumnsMutationKey() {
  return ['v2', '/v2/user/channels/{channelId}/columns', 'POST'] as const
}

export function getPostV2UserChannelsChannelIdColumnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserChannelsChannelIdColumnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.channels(params).columns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserChannelsChannelIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserChannelsChannelIdColumnsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerIndexQueryKey() {
  return ['v2', '/v2/user/customer/'] as const
}

export function getV2UserCustomerIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.customer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerIndexQueryKey>
  >({
    queryKey: getV2UserCustomerIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserCustomerAccountQueryKey() {
  return ['v2', '/v2/user/customer/account'] as const
}

export function getV2UserCustomerAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.account.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.customer.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerAccountQueryKey>
  >({
    queryKey: getV2UserCustomerAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserCustomerAccountActivateMutationKey() {
  return ['v2', '/v2/user/customer/account/activate', 'POST'] as const
}

export function getPostV2UserCustomerAccountActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.activate.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.activate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerAccountActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerAccountActivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.activate.post>[0]
          options?: Parameters<typeof client.v2.user.customer.account.activate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerAccountActivateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerAccountChangeEmailMutationKey() {
  return ['v2', '/v2/user/customer/account/changeEmail', 'POST'] as const
}

export function getPostV2UserCustomerAccountChangeEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerAccountChangeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.changeEmail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerAccountChangeEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[0]
          options?: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerAccountChangeEmailMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerAccountChangePasswordMutationKey() {
  return ['v2', '/v2/user/customer/account/changePassword', 'POST'] as const
}

export function getPostV2UserCustomerAccountChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.changePassword.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.changePassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerAccountChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.changePassword.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerAccountChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.changePassword.post>[0]
          options?: Parameters<typeof client.v2.user.customer.account.changePassword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerAccountChangePasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserCustomerAccountCompanyInfoMutationKey() {
  return ['v2', '/v2/user/customer/account/companyInfo', 'PUT'] as const
}

export function getPutV2UserCustomerAccountCompanyInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCustomerAccountCompanyInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.companyInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCustomerAccountCompanyInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[0]
          options?: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserCustomerAccountCompanyInfoMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerAccountCreditCardInfoQueryKey() {
  return ['v2', '/v2/user/customer/account/creditCardInfo'] as const
}

export function getV2UserCustomerAccountCreditCardInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerAccountCreditCardInfoQueryKey>
  >({
    queryKey: getV2UserCustomerAccountCreditCardInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.account.creditCardInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerAccountCreditCardInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountCreditCardInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerAccountCreditCardInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerAccountCreditCardInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountCreditCardInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerAccountCreditCardInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserCustomerAccountCreditCardInfoMutationKey() {
  return ['v2', '/v2/user/customer/account/creditCardInfo', 'PUT'] as const
}

export function getPutV2UserCustomerAccountCreditCardInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCustomerAccountCreditCardInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.creditCardInfo.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCustomerAccountCreditCardInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[0]
          options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserCustomerAccountCreditCardInfoMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2UserCustomerAccountPersonalInfoMutationKey() {
  return ['v2', '/v2/user/customer/account/personalInfo', 'PUT'] as const
}

export function getPutV2UserCustomerAccountPersonalInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCustomerAccountPersonalInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.personalInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCustomerAccountPersonalInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[0]
          options?: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserCustomerAccountPersonalInfoMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerAccountProfilePictureInfoQueryKey() {
  return ['v2', '/v2/user/customer/account/profilePictureInfo'] as const
}

export function getV2UserCustomerAccountProfilePictureInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerAccountProfilePictureInfoQueryKey>
  >({
    queryKey: getV2UserCustomerAccountProfilePictureInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.account.profilePictureInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerAccountProfilePictureInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountProfilePictureInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerAccountProfilePictureInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerAccountProfilePictureInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerAccountProfilePictureInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerAccountProfilePictureInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserCustomerAccountProfilePictureInfoMutationKey() {
  return ['v2', '/v2/user/customer/account/profilePictureInfo', 'PUT'] as const
}

export function getPutV2UserCustomerAccountProfilePictureInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserCustomerAccountProfilePictureInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.profilePictureInfo.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserCustomerAccountProfilePictureInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[0]
          options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserCustomerAccountProfilePictureInfoMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerAccountResendEmailActivationMutationKey() {
  return ['v2', '/v2/user/customer/account/resendEmailActivation', 'POST'] as const
}

export function getPostV2UserCustomerAccountResendEmailActivationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerAccountResendEmailActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.account.resendEmailActivation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerAccountResendEmailActivation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[0]
          options?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerAccountResendEmailActivationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerBillingPeriodsQueryKey() {
  return ['v2', '/v2/user/customer/billingPeriods'] as const
}

export function getV2UserCustomerBillingPeriodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.customer.billingPeriods.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerBillingPeriodsQueryKey>
  >({
    queryKey: getV2UserCustomerBillingPeriodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.billingPeriods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerBillingPeriods<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerBillingPeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.billingPeriods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerBillingPeriodsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerBillingPeriods<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerBillingPeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.billingPeriods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerBillingPeriodsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCustomerContractsQueryKey() {
  return ['v2', '/v2/user/customer/contracts'] as const
}

export function getV2UserCustomerContractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.customer.contracts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerContractsQueryKey>
  >({
    queryKey: getV2UserCustomerContractsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerContractsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerContractsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserCustomerContractsMutationKey() {
  return ['v2', '/v2/user/customer/contracts', 'POST'] as const
}

export function getPostV2UserCustomerContractsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.contracts.post>[0]
      options?: Parameters<typeof client.v2.user.customer.contracts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerContractsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.contracts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerContracts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.contracts.post>[0]
          options?: Parameters<typeof client.v2.user.customer.contracts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerContractsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerContractsCurrentDisableAutoRenewalMutationKey() {
  return ['v2', '/v2/user/customer/contracts/current/disableAutoRenewal', 'POST'] as const
}

export function getPostV2UserCustomerContractsCurrentDisableAutoRenewalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>[0]
      options?: Parameters<
        typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerContractsCurrentDisableAutoRenewalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.customer.contracts.current.disableAutoRenewal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerContractsCurrentDisableAutoRenewal<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
          >[0]
          options?: Parameters<
            typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerContractsCurrentDisableAutoRenewalMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerContractsCurrentReenableAutoRenewalMutationKey() {
  return ['v2', '/v2/user/customer/contracts/current/reenableAutoRenewal', 'POST'] as const
}

export function getPostV2UserCustomerContractsCurrentReenableAutoRenewalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerContractsCurrentReenableAutoRenewalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.customer.contracts.current.reenableAutoRenewal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerContractsCurrentReenableAutoRenewal<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
          >[0]
          options?: Parameters<
            typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerContractsCurrentReenableAutoRenewalMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserCustomerContractsNextMutationKey() {
  return ['v2', '/v2/user/customer/contracts/next', 'DELETE'] as const
}

export function getDeleteV2UserCustomerContractsNextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[0]
      options?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserCustomerContractsNextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.contracts.next.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCustomerContractsNext<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[0]
          options?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserCustomerContractsNextMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerFriendsUserIdQueryKey(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
) {
  return ['v2', '/v2/user/customer/friends/{userId}', params] as const
}

export function getV2UserCustomerFriendsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.customer.friends>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerFriendsUserIdQueryKey>
  >({
    queryKey: getV2UserCustomerFriendsUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer
        .friends(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerFriendsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerFriendsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.friends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerFriendsUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerFriendsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerFriendsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.friends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerFriendsUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCustomerInvoicesQueryKey() {
  return ['v2', '/v2/user/customer/invoices'] as const
}

export function getV2UserCustomerInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.customer.invoices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerInvoicesQueryKey>
  >({
    queryKey: getV2UserCustomerInvoicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserCustomerOffersQueryKey() {
  return ['v2', '/v2/user/customer/offers'] as const
}

export function getV2UserCustomerOffersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.customer.offers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerOffersQueryKey>
  >({
    queryKey: getV2UserCustomerOffersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.offers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerOffers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.offers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerOffers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.offers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserCustomerOffersMutationKey() {
  return ['v2', '/v2/user/customer/offers', 'POST'] as const
}

export function getPostV2UserCustomerOffersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.offers.post>[0]
      options?: Parameters<typeof client.v2.user.customer.offers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerOffersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.offers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.offers.post>[0]
          options?: Parameters<typeof client.v2.user.customer.offers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerOffersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerSecurityLogoutMutationKey() {
  return ['v2', '/v2/user/customer/security/logout', 'POST'] as const
}

export function getPostV2UserCustomerSecurityLogoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.user.customer.security.logout.post>[0]
      options?: Parameters<typeof client.v2.user.customer.security.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerSecurityLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.security.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerSecurityLogout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.user.customer.security.logout.post>[0]
          options?: Parameters<typeof client.v2.user.customer.security.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerSecurityLogoutMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerStoresQueryKey() {
  return ['v2', '/v2/user/customer/stores'] as const
}

export function getV2UserCustomerStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.customer.stores.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerStoresQueryKey>
  >({
    queryKey: getV2UserCustomerStoresQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerStores<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerStores<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2UserCustomerStoresMutationKey() {
  return ['v2', '/v2/user/customer/stores', 'POST'] as const
}

export function getPostV2UserCustomerStoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.customer.stores.post>[0]
      options?: Parameters<typeof client.v2.user.customer.stores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.stores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerStores<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.customer.stores.post>[0]
          options?: Parameters<typeof client.v2.user.customer.stores.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerStoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerStoresStoreIdQueryKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}', params] as const
}

export function getV2UserCustomerStoresStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerStoresStoreIdQueryKey>
  >({
    queryKey: getV2UserCustomerStoresStoreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerStoresStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerStoresStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2UserCustomerStoresStoreIdMutationKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}', 'DELETE'] as const
}

export function getDeleteV2UserCustomerStoresStoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.customer.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserCustomerStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.stores(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserCustomerStoresStoreIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2UserCustomerStoresStoreIdMutationKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}', 'PATCH'] as const
}

export function getPatchV2UserCustomerStoresStoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.customer.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2UserCustomerStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer.stores(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2UserCustomerStoresStoreIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerStoresStoreIdAlertsQueryKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/alerts', params] as const
}

export function getV2UserCustomerStoresStoreIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerStoresStoreIdAlertsQueryKey>
  >({
    queryKey: getV2UserCustomerStoresStoreIdAlertsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerStoresStoreIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerStoresStoreIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerStoresStoreIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerStoresStoreIdAlertsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerStoresStoreIdAlertsMutationKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/alerts', 'POST'] as const
}

export function getPostV2UserCustomerStoresStoreIdAlertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.customer.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerStoresStoreIdAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerStoresStoreIdAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerStoresStoreIdAlertsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerStoresStoreIdRightsQueryKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/rights', params] as const
}

export function getV2UserCustomerStoresStoreIdRightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerStoresStoreIdRightsQueryKey>
  >({
    queryKey: getV2UserCustomerStoresStoreIdRightsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .rights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerStoresStoreIdRights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdRightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerStoresStoreIdRightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerStoresStoreIdRights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdRightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerStoresStoreIdRightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserCustomerStoresStoreIdSharesQueryKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares', params] as const
}

export function getV2UserCustomerStoresStoreIdSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerStoresStoreIdSharesQueryKey>
  >({
    queryKey: getV2UserCustomerStoresStoreIdSharesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .shares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerStoresStoreIdShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserCustomerStoresStoreIdSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerStoresStoreIdShares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerStoresStoreIdSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserCustomerStoresStoreIdSharesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserCustomerStoresStoreIdSharesMutationKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares', 'POST'] as const
}

export function getPostV2UserCustomerStoresStoreIdSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.customer.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserCustomerStoresStoreIdSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserCustomerStoresStoreIdShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.customer.stores>['shares']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserCustomerStoresStoreIdSharesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserCustomerStoresStoreIdSharesUserIdMutationKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares/{userId}', 'DELETE'] as const
}

export function getDeleteV2UserCustomerStoresStoreIdSharesUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserCustomerStoresStoreIdSharesUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.customer
        .stores(params)
        .shares(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserCustomerStoresStoreIdSharesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserCustomerStoresStoreIdSharesUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserCustomerZendeskTokenQueryKey() {
  return ['v2', '/v2/user/customer/zendeskToken'] as const
}

export function getV2UserCustomerZendeskTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.customer.zendeskToken.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserCustomerZendeskTokenQueryKey>
  >({
    queryKey: getV2UserCustomerZendeskTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.customer.zendeskToken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserCustomerZendeskToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerZendeskTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.zendeskToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserCustomerZendeskTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserCustomerZendeskToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserCustomerZendeskTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.customer.zendeskToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserCustomerZendeskTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserLegacyTrackingChannelCatalogsIndexQueryKey(
  options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/legacyTracking/channelCatalogs/', keyArgs] as const
}

export function getV2UserLegacyTrackingChannelCatalogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsIndexQueryKey>
  >({
    queryKey: getV2UserLegacyTrackingChannelCatalogsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.legacyTracking.channelCatalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserLegacyTrackingChannelCatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserLegacyTrackingChannelCatalogsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserLegacyTrackingChannelCatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserLegacyTrackingChannelCatalogsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryKey(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}', params] as const
}

export function getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryKey>
  >({
    queryKey: getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.legacyTracking
        .channelCatalogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserLegacyTrackingChannelCatalogsChannelCatalogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserLegacyTrackingChannelCatalogsChannelCatalogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateMutationKey() {
  return [
    'v2',
    '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}/migrate',
    'POST',
  ] as const
}

export function getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.legacyTracking
        .channelCatalogs(params)
        .migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserLovIndexQueryKey() {
  return ['v2', '/v2/user/lov/'] as const
}

export function getV2UserLovIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.lov.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.lov.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserLovIndexQueryKey>
  >({
    queryKey: getV2UserLovIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.lov.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserLovIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.lov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLovIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.lov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserLovIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserLovIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.lov.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLovIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.lov.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserLovIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserLovListNameQueryKey(params: Parameters<typeof client.v2.user.lov>[0]) {
  return ['v2', '/v2/user/lov/{listName}', params] as const
}

export function getV2UserLovListNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.lov>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.lov>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserLovListNameQueryKey>
  >({
    queryKey: getV2UserLovListNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user
        .lov(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserLovListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.lov>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLovListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.lov>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserLovListNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserLovListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.lov>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserLovListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.user.lov>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserLovListNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserMarketplacesChannelcatalogsIndexQueryKey(
  options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/channelcatalogs/', keyArgs] as const
}

export function getV2UserMarketplacesChannelcatalogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesChannelcatalogsIndexQueryKey>
  >({
    queryKey: getV2UserMarketplacesChannelcatalogsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.channelcatalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesChannelcatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesChannelcatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
    >['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
    >['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
          >['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryKey
    >
  >({
    queryKey:
      getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.channelcatalogs
        .publications(params)(params2)
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/publish',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['publish']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
          >['publish']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.channelcatalogs
        .publications(params)(params2)
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
        >['publish']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
              >['publish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
            >['publish']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
            >['publish']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/properties',
    params,
    keyArgs,
  ] as const
}

export function getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryKey>
  >({
    queryKey: getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces
        .channelcatalogs(params)
        .properties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
) {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    params,
  ] as const
}

export function getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryKey>
  >({
    queryKey: getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces
        .channelcatalogs(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces
        .channelcatalogs(params)
        .settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersIndexQueryKey() {
  return ['v2', '/v2/user/marketplaces/orders/'] as const
}

export function getV2UserMarketplacesOrdersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersIndexQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersAutomaticTransitionsQueryKey(
  options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/automaticTransitions', keyArgs] as const
}

export function getV2UserMarketplacesOrdersAutomaticTransitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersAutomaticTransitionsQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersAutomaticTransitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.automaticTransitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersAutomaticTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersAutomaticTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersAutomaticTransitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersAutomaticTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersAutomaticTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersAutomaticTransitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersAutomaticTransitionsMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/automaticTransitions', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersAutomaticTransitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersAutomaticTransitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.automaticTransitions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersAutomaticTransitions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.automaticTransitions.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersAutomaticTransitionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/batches/changeOrders/{changeOrderType}',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.batches.changeOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.batches
        .changeOrders(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.batches.changeOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
          >[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
          >[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersExportationsQueryKey(
  options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/exportations', keyArgs] as const
}

export function getV2UserMarketplacesOrdersExportationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersExportationsQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersExportationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.exportations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersExportations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersExportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersExportationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersExportations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersExportationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersExportationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersExportationsMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/exportations', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersExportationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersExportationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.exportations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersExportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[0]
          options?: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersExportationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersHarvestMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/harvest', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersHarvestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersHarvestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.harvest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersHarvest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[0]
          options?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersHarvestMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersInvoicesGenerateMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/generate', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersInvoicesGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[0]
      options: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersInvoicesGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.invoices.generate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersInvoicesGenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[0]
          options: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersInvoicesGenerateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/getPdfInvoice', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersInvoicesGetPdfInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design'] as const
}

export function getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.invoices.settings.design.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersInvoicesSettingsDesignQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsDesignMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design', 'PUT'] as const
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsDesignMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserMarketplacesOrdersInvoicesSettingsDesignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.invoices.settings.design.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
          >[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserMarketplacesOrdersInvoicesSettingsDesignMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design/preview', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
      >[0]
      options: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.marketplaces.orders.invoices.settings.design.preview.post(
          body,
          options,
        )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersInvoicesSettingsDesignPreview<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
          >[0]
          options: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/general'] as const
}

export function getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.v2.user.marketplaces.orders.invoices.settings.general.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersInvoicesSettingsGeneralQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/general', 'PUT'] as const
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v2.user.marketplaces.orders.invoices.settings.general.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
          >[0]
          options?: Parameters<
            typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/generate',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
          >['generate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['generate']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .invoices(params)(params2)(params3)
        .generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
              >['generate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
            >['generate']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
            >['generate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/preview',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['preview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
          >['preview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['preview']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['preview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .invoices(params)(params2)(params3)
        .preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
        >['preview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
              >['preview']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
            >['preview']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
            >['preview']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersListFullMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/list/full', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersListFullMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[0]
      options: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersListFullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.list.full.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersListFull<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[0]
          options: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersListFullMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersListLightMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/list/light', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersListLightMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersListLightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.list.light.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersListLight<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[0]
          options?: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersListLightMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersStatusQueryKey(
  options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/status', keyArgs] as const
}

export function getV2UserMarketplacesOrdersStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersStatusQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersSubscriptionsIndexQueryKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/'] as const
}

export function getV2UserMarketplacesOrdersSubscriptionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIndexQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersSubscriptionsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersSubscriptionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersSubscriptionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersSubscriptionsIdQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
) {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', params] as const
}

export function getV2UserMarketplacesOrdersSubscriptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersSubscriptionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersSubscriptionsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2UserMarketplacesOrdersSubscriptionsIdMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteV2UserMarketplacesOrdersSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UserMarketplacesOrdersSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2UserMarketplacesOrdersSubscriptionsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdActivateMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/activate', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersSubscriptionsIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersSubscriptionsIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersSubscriptionsIdActivateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/deactivate', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersSubscriptionsIdDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['deactivate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.user.marketplaces.orders.subscriptions
            >['deactivate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.user.marketplaces.orders.subscriptions
            >['deactivate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/user/marketplaces/orders/subscriptions/{id}/reporting',
    params,
    keyArgs,
  ] as const
}

export function getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryKey>
  >({
    queryKey: getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .reporting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersSubscriptionsIdReporting<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['reporting']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersSubscriptionsIdReporting<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['reporting']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersSubscriptionsIdReportingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdRetryMutationKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/retry', 'POST'] as const
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UserMarketplacesOrdersSubscriptionsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces.orders
        .subscriptions(params)
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersSubscriptionsIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2UserMarketplacesOrdersSubscriptionsIdRetryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
    >
  >({
    queryKey: getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    params,
    params2,
    params3,
  ] as const
}

export function getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
    >
  >({
    queryKey: getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['clearMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
          >['clearMerchantOrderInfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['clearMerchantOrderInfo']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['clearMerchantOrderInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .clearMerchantOrderInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['clearMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
              >['clearMerchantOrderInfo']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['clearMerchantOrderInfo']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['clearMerchantOrderInfo']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['harvest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
          >['harvest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['harvest']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['harvest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .harvest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['harvest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
              >['harvest']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['harvest']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['harvest']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history',
    params,
    params2,
    params3,
  ] as const
}

export function getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
          >['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey
    >
  >({
    queryKey:
      getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['setMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
          >['setMerchantOrderInfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['setMerchantOrderInfo']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['setMerchantOrderInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)
        .setMerchantOrderInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
        >['setMerchantOrderInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
              >['setMerchantOrderInfo']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['setMerchantOrderInfo']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
            >['setMerchantOrderInfo']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
    'POST',
  ] as const
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.user.marketplaces
        .orders(params)(params2)(params3)(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
